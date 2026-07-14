import { Program, ServiceArea, GalleryItem, TeamMember, OrgMetadata } from './types';
import { base64Images } from './images';

export const metadata: OrgMetadata = {
  name: "Soulrays Social Foundation",
  tagline: "Serving rural Assam with dignity, health and hope.",
  type: "Section 8 Registered Non-Profit Company",
  founded: "26 March 2025",
  cin: "U85500AS2025NPL027865",
  pan: "ABPCS7063Q",
  tan: "SHLS13848C",
  darpanId: "AS/2025/0597979",
  licenceNum: "166237",
  address: "107, Liladhar Kataki Path, Jyotinagar, Morikolong, Nagaon, Assam 782001",
  email: "pradipsarkar1168@gmail.com",
  phone: "+91 93873 16621",
  reg12A: "Provisionally registered (AY 2026-27 to 2028-29)",
  reg80G: "Provisionally registered (AY 2026-27 to 2028-29)",
  csrNumber: "CSR00098802",
  darpanRegDate: "17-04-2025",
  username: "soulrays",
  csrEmail: "bazrangbalicredofin@gmail.com"
};

const rawPrograms: Program[] = [
  {
    id: "medical",
    title: "Medical Camps",
    description: "Free health check-ups, mobile diagnostics, and essential medicines in remote, underserved villages of central Assam.",
    image: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.07.39_PM.jpeg",
    longDescription: "Our mobile healthcare initiative conducts systematic medical camps in villages devoid of primary health centres. Led by professional medical practitioners and nursing staff, these camps provide primary health consultations, non-invasive diagnostic screenings, pediatric check-ups, nutritional guidance for mothers, and free essential medicines.",
    impactStat: "50+ Camps Held",
    beneficiaries: "3,200+ Rural Villagers"
  },
  {
    id: "nutrition",
    title: "Mid-Day Meal",
    description: "Nutritious, freshly-cooked meals served to children from backward communities to fight hunger and encourage education.",
    image: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.03.16_PM.jpeg",
    longDescription: "To combat childhood hunger and promote regular school enrollment, we cook and distribute healthy, balanced meals to children from underprivileged families. Each meal is designed to meet age-appropriate caloric and nutritional standards, featuring rice, dal, seasonal vegetables, and eggs.",
    impactStat: "15,000+ Meals Served",
    beneficiaries: "450+ Underprivileged Children"
  },
  {
    id: "education",
    title: "Education & Computer Literacy",
    description: "Free computer classes, basic hardware/software skills, and educational kits for rural youth.",
    image: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.01.09_PM.jpeg",
    longDescription: "We operate rural digital learning hubs equipped with computers where children and young adults learn basic computer operation, word processing, internet safety, and digital tool usage. We also provide tutoring in core academic subjects and distribute essential learning kits.",
    impactStat: "120+ Digital Graduates",
    beneficiaries: "280+ Active Rural Students"
  },
  {
    id: "marriage",
    title: "Marriage Support for BPL Families",
    description: "Financial assistance and material support to help below-poverty-line families conduct lawful and dignified weddings.",
    image: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.19.06_PM.jpeg",
    longDescription: "We believe that major social transitions should be respectful and stress-free for families facing extreme economic hardships. Our foundation supports low-income, BPL households with basic marriage items, clothing, ceremonial assistance, and legal registration support to hold simple, lawful, and dignified weddings.",
    impactStat: "18+ Weddings Supported",
    beneficiaries: "18+ BPL Households"
  }
];

export const programs: Program[] = rawPrograms.map(p => ({
  ...p,
  image: base64Images[p.image] || p.image
}));

export const serviceAreas: ServiceArea[] = [
  { name: "Nagaon", lat: 26.3503, lng: 92.7030, district: "Nagaon", description: "Headquarters & Central Coordination Hub" },
  { name: "Mahguri", lat: 26.3023, lng: 92.6854, district: "Nagaon", description: "Medical Camps & Nutritious Meal Support" },
  { name: "Lanka", lat: 25.9142, lng: 92.9515, district: "Hojai", description: "Primary Education Aid & Marriage Support" },
  { name: "Gorajan", lat: 26.3812, lng: 92.7932, district: "Nagaon", description: "Rural Computer Center & Medical Camps" },
  { name: "Doboka", lat: 26.1305, lng: 92.8791, district: "Hojai", description: "Mid-Day Meal Support & Social Welfare" },
  { name: "Borpam Pub", lat: 26.2415, lng: 92.7312, district: "Nagaon", description: "Mobile Health Awareness & Sanitation Drives" },
  { name: "Chaitan", lat: 26.3312, lng: 92.6123, district: "Nagaon", description: "Nutrition Drives & Primary Education Kits" },
  { name: "Jengoni", lat: 26.3980, lng: 92.6645, district: "Nagaon", description: "Welfare Programs for Backward Communities" },
  { name: "Boralimari", lat: 26.4312, lng: 92.6212, district: "Nagaon", description: "Flood Relief Camp Coordination & Medical Aid" },
  { name: "Kaloni Jalah", lat: 26.3123, lng: 92.7480, district: "Nagaon", description: "BPL Marriage Support & Financial Aid Sessions" },
  { name: "Melekating", lat: 26.3752, lng: 92.7112, district: "Nagaon", description: "Youth Digital Literacy Hub" }
];

const rawGalleryItems: GalleryItem[] = [
  {
    id: "img_1",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.01.09_PM.jpeg",
    alt: "Empowering Rural Students with Digital Literacy",
    programId: "education",
    caption: "Young students in rural Assam actively participate in a hands-on computer class, learning essential digital skills through interactive modules. This educational initiative aims to bridge the digital divide and equip children with the technological tools needed for future academic success."
  },
  {
    id: "img_2",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.01.10_PM.jpeg",
    alt: "Digital Literacy and Computer Training Class",
    programId: "education",
    caption: "Young women in rural Assam actively engage in learning essential computer skills at a community digital literacy lab. This training helps bridge the technology gap and empowers them with the technical proficiency needed for modern educational and career opportunities."
  },
  {
    id: "img_3",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.01.10_PM_1.jpeg",
    alt: "Practical IT & Keyboard Skills Session",
    programId: "education",
    caption: "Primary and secondary school boys and girls gain confident hands-on experience using computer keyboards and screens in our Nagaon technology lab."
  },
  {
    id: "img_4",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.01.11_PM.jpeg",
    alt: "Digital Literacy and Computer Skills Training",
    programId: "education",
    caption: "Students in rural Assam learn essential computer skills and digital literacy in a structured classroom setting, equipping them with tools for a brighter future."
  },
  {
    id: "img_5",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.01.11_PM_1.jpeg",
    alt: "Interactive Digital Classroom",
    programId: "education",
    caption: "Our experienced local instructors guide students through desktop operating systems, word processing, and creative digital learning tools."
  },
  {
    id: "img_6",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.03.16_PM.jpeg",
    alt: "Hygienic Cooking & Kitchen Preparations",
    programId: "nutrition",
    caption: "Dedicated foundation cooks and volunteers prepare hot, fresh, and nutritious lunches using clean, locally sourced ingredients."
  },
  {
    id: "img_7",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.03.17_PM.jpeg",
    alt: "Nourishing Schoolchildren through Nutrition Drive",
    programId: "nutrition",
    caption: "Schoolchildren in Nagaon happily receive nutritious daily mid-day meals packed with balanced proteins, grains, and fresh vegetables."
  },
  {
    id: "img_8",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.03.17_PM_1.jpeg",
    alt: "Child Nutrition and Healthy Lunches",
    programId: "nutrition",
    caption: "Volunteers distribute freshly prepared meals to under-resourced rural schools, promoting healthy growth and continuous classroom attendance."
  },
  {
    id: "img_9",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.03.17_PM_2.jpeg",
    alt: "Bulk Food Cooking for Rural Communities",
    programId: "nutrition",
    caption: "A snapshot of Soulrays foundation's community kitchen preparing steaming, nutrient-dense hot pots of food for distributing to remote hamlets."
  },
  {
    id: "img_10",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.03.18_PM.jpeg",
    alt: "Respectful Service of Daily Mid-Day Meals",
    programId: "nutrition",
    caption: "Providing warm, hygienic meals with dignity to rural Assam children, ensuring zero barriers to nutrition and regular elementary schooling."
  },
  {
    id: "img_11",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.03.18_PM_1.jpeg",
    alt: "Fresh Cooked Food Relief Camp",
    programId: "nutrition",
    caption: "Smiles of joy as village children enjoy high-protein, delicious lunches prepared lovingly by the community catering network."
  },
  {
    id: "img_12",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.03.18_PM_2.jpeg",
    alt: "Healthy Grains and High-Diet Nutrition Program",
    programId: "nutrition",
    caption: "Plates of fresh and clean food served lovingly to combat severe childhood malnutrition in underprivileged pockets of central Assam."
  },
  {
    id: "img_13",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.07.39_PM.jpeg",
    alt: "Free General Healthcare and Medical Camp",
    programId: "medical",
    caption: "Experienced visiting doctors consult rural residents, performing diagnosis and prescribing treatment for common health ailments."
  },
  {
    id: "img_14",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.07.39_PM_1.jpeg",
    alt: "Complimentary Medicine Distribution Desk",
    programId: "medical",
    caption: "Providing crucial, quality prescription drugs, vitamin supplements, and pediatric drops free of charge during our mobile medical campaigns."
  },
  {
    id: "img_15",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.07.39_PM_2.jpeg",
    alt: "Mobile Medical Consultation Clinic",
    programId: "medical",
    caption: "Visiting doctors counsel village mothers on infant health, general hygiene, sanitation, and child immunizations."
  },
  {
    id: "img_16",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.07.40_PM.jpeg",
    alt: "Community Health and Wellness Session",
    programId: "medical",
    caption: "A group of women in Gendhua Pathar, Assam, participate in a guided physical wellness and stretching session focused on preventive health. These grassroots initiatives encourage active lifestyles and promote long-term physical well-being among rural communities."
  },
  {
    id: "img_17",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.07.40_PM_1.jpeg",
    alt: "Primary Health Checkup and Screenings",
    programId: "medical",
    caption: "Checking vital signs, blood pressure, and hemoglobin levels for senior villagers and mothers during our monthly diagnostic camps."
  },
  {
    id: "img_18",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.19.06_PM.jpeg",
    alt: "Support Kits for Underprivileged Weddings",
    programId: "marriage",
    caption: "Soulrays Foundation distributes essential wedding startup kits including blankets, heavy winter clothing, and kitchen cookware to support poor families."
  },
  {
    id: "img_19",
    src: "/ngo_images/WhatsApp_Image_2026-07-13_at_3.19.06_PM_1.jpeg",
    alt: "Empowering BPL Brides and Groom Families",
    programId: "marriage",
    caption: "Gifting utility kits to lower-income community families, restoring joy, dignity, and startup relief for newlywed couples in central Assam."
  }
];

export const galleryItems: GalleryItem[] = rawGalleryItems.map(item => ({
  ...item,
  src: base64Images[item.src] || item.src
}));

export const team: TeamMember[] = [
  {
    name: "Pradip Sarkar",
    role: "President & Co-founder",
    din: "11021411",
    appointed: "26/03/2025",
    bio: "A grassroots social leader who envisioned Soulrays Social Foundation to provide basic healthcare, nutrition, and digital opportunities directly to remote villages in Assam."
  },
  {
    name: "Papri Sarkar",
    role: "Secretary & Director",
    din: "11021410",
    appointed: "26/03/2025",
    bio: "Pioneering coordinator managing field implementation, educational kit distribution, and organizing dignity support schemes for low-income families."
  },
  {
    name: "Renu Bala Das",
    role: "Treasurer",
    bio: "Ensures absolute financial compliance, transparency, and regular reporting for our Section 8 non-profit so that every rupee donated goes directly to field impact."
  }
];

export function getImageOverlayText(imgSrc: string): { company: string; location: string } {
  const places = ["Nagaon", "Mahguri", "Lanka", "Gorajan", "Doboka", "Borpam Pub", "Chaitan", "Jengoni", "Boralimari", "Kaloni Jalah", "Melekating"];
  let hash = 0;
  const str = imgSrc || "";
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % places.length;
  return {
    company: "Soulrays",
    location: places[index]
  };
}
