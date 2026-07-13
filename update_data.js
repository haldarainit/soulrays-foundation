import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "src", "data.ts");
const CLASSIFICATION_FILE = path.join(process.cwd(), "public", "ngo_images", "classification.json");

function main() {
  console.log("Updating src/data.ts with actual NGO images...");

  if (!fs.existsSync(CLASSIFICATION_FILE)) {
    console.error(`Error: ${CLASSIFICATION_FILE} does not exist. Image classification must complete first.`);
    process.exit(1);
  }

  const items = JSON.parse(fs.readFileSync(CLASSIFICATION_FILE, "utf-8"));
  console.log(`Loaded ${items.length} classified images.`);

  // Group by category
  const categories = {
    medical: [],
    nutrition: [],
    education: [],
    marriage: [],
    hero: []
  };

  items.forEach(item => {
    if (categories[item.category]) {
      categories[item.category].push(item);
    } else {
      categories.medical.push(item); // fallback
    }
  });

  console.log("Image distribution by category:", {
    medical: categories.medical.length,
    nutrition: categories.nutrition.length,
    education: categories.education.length,
    marriage: categories.marriage.length,
    hero: categories.hero.length
  });

  let dataContent = fs.readFileSync(DATA_FILE, "utf-8");

  // 1. Update Programs
  // We want to replace the mock images for each of the four programs:
  // - medical: standard image: categories.medical[0] or fallback
  // - nutrition: categories.nutrition[0] or fallback
  // - education: categories.education[0] or fallback
  // - marriage: categories.marriage[0] or fallback

  const programsPartStart = dataContent.indexOf("export const programs: Program[] = [");
  const programsPartEnd = dataContent.indexOf("export const serviceAreas: ServiceArea[] = [");

  if (programsPartStart === -1 || programsPartEnd === -1) {
    console.error("Error: Could not locate programs or serviceAreas blocks in src/data.ts");
    process.exit(1);
  }

  // Pick program images (using relative paths from root, so starting with '/ngo_images/xxx.jpeg')
  const medImg = categories.medical[0]?.filePath || "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800";
  const nutImg = categories.nutrition[0]?.filePath || "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800";
  const eduImg = categories.education[0]?.filePath || "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800";
  const marImg = categories.marriage[0]?.filePath || "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&q=80&w=800";

  const newProgramsArray = `export const programs: Program[] = [
  {
    id: "medical",
    title: "Medical Camps",
    description: "Free health check-ups, mobile diagnostics, and essential medicines in remote, underserved villages of central Assam.",
    image: "${medImg}",
    longDescription: "Our mobile healthcare initiative conducts systematic medical camps in villages devoid of primary health centres. Led by professional medical practitioners and nursing staff, these camps provide primary health consultations, non-invasive diagnostic screenings, pediatric check-ups, nutritional guidance for mothers, and free essential medicines.",
    impactStat: "50+ Camps Held",
    beneficiaries: "3,200+ Rural Villagers"
  },
  {
    id: "nutrition",
    title: "Mid-Day Meal",
    description: "Nutritious, freshly-cooked meals served to children from backward communities to fight hunger and encourage education.",
    image: "${nutImg}",
    longDescription: "To combat childhood hunger and promote regular school enrollment, we cook and distribute healthy, balanced meals to children from underprivileged families. Each meal is designed to meet age-appropriate caloric and nutritional standards, featuring rice, dal, seasonal vegetables, and eggs.",
    impactStat: "15,000+ Meals Served",
    beneficiaries: "450+ Underprivileged Children"
  },
  {
    id: "education",
    title: "Education & Computer Literacy",
    description: "Free computer classes, basic hardware/software skills, and educational kits for rural youth.",
    image: "${eduImg}",
    longDescription: "We operate rural digital learning hubs equipped with computers where children and young adults learn basic computer operation, word processing, internet safety, and digital tool usage. We also provide tutoring in core academic subjects and distribute essential learning kits.",
    impactStat: "120+ Digital Graduates",
    beneficiaries: "280+ Active Rural Students"
  },
  {
    id: "marriage",
    title: "Marriage Support for BPL Families",
    description: "Financial assistance and material support to help below-poverty-line families conduct lawful and dignified weddings.",
    image: "${marImg}",
    longDescription: "We believe that major social transitions should be respectful and stress-free for families facing extreme economic hardships. Our foundation supports low-income, BPL households with basic marriage items, clothing, ceremonial assistance, and legal registration support to hold simple, lawful, and dignified weddings.",
    impactStat: "18+ Weddings Supported",
    beneficiaries: "18+ BPL Households"
  }
];\n\n`;

  // 2. Update Gallery
  const galleryPartStart = dataContent.indexOf("export const galleryItems: GalleryItem[] = [");
  const galleryPartEnd = dataContent.indexOf("export const team: TeamMember[] = [");

  if (galleryPartStart === -1 || galleryPartEnd === -1) {
    console.error("Error: Could not locate galleryItems or team blocks in src/data.ts");
    process.exit(1);
  }

  // Construct gallery items array
  const galleryItemLines = [];
  items.forEach((item, idx) => {
    // Determine which programId this belongs to:
    // If it's medical/healthcare -> medical
    // If it's nutrition -> nutrition
    // If it's education -> education
    // If it's marriage -> marriage
    // If it's hero -> we can classify it under "medical" or any other in gallery (or keep as hero and let it show in general gallery)
    const progId = (item.category === "hero") ? "medical" : item.category;
    
    galleryItemLines.push(`  {
    id: "img_${idx + 1}",
    src: "${item.filePath}",
    alt: "${item.title.replace(/"/g, '\\"')}",
    programId: "${progId}",
    caption: "${item.caption.replace(/"/g, '\\"')}"
  }`);
  });

  const newGalleryArray = `export const galleryItems: GalleryItem[] = [\n${galleryItemLines.join(",\n")}\n];\n\n`;

  // Piece together the new file contents
  const beforePrograms = dataContent.substring(0, programsPartStart);
  const betweenProgAndGallery = dataContent.substring(programsPartEnd, galleryPartStart);
  const afterGallery = dataContent.substring(galleryPartEnd);

  const updatedContent = beforePrograms + newProgramsArray + betweenProgAndGallery + newGalleryArray + afterGallery;
  
  fs.writeFileSync(DATA_FILE, updatedContent, "utf-8");
  console.log("Successfully updated src/data.ts with all local NGO images!");

  // 3. Let's find if we can output a hero image setting to write to a config or update the default in App.tsx
  const bestHero = categories.hero[0] || categories.medical[0] || items[0];
  if (bestHero) {
    console.log(`\nRECOMMENDED HERO IMAGE: ${bestHero.filePath} (${bestHero.title})`);
  }
}

main();
