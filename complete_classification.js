import { GoogleGenAI, Type } from "@google/genai";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("Error: GEMINI_API_KEY is not defined in the environment.");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const IMAGES_DIR = path.join(process.cwd(), "public", "ngo_images");
const CLASSIFICATION_PATH = path.join(IMAGES_DIR, "classification.json");

async function main() {
  console.log("Starting final incremental classification using gemini-3.5-flash...");

  let results = [];
  if (fs.existsSync(CLASSIFICATION_PATH)) {
    try {
      results = JSON.parse(fs.readFileSync(CLASSIFICATION_PATH, "utf-8"));
      // Filter out any invalid items
      results = results.filter(r => r && r.filename && r.category && r.title && r.caption);
      console.log(`Loaded ${results.length} valid classified images from classification.json.`);
    } catch (e) {
      console.warn("Could not parse existing classification.json. Starting fresh.");
    }
  }

  const existingFilenames = new Set(results.map(r => r.filename));

  // Find all images in the directory
  const allFiles = fs.readdirSync(IMAGES_DIR).filter(file => {
    const ext = path.extname(file).toLowerCase();
    return ext === ".jpeg" || ext === ".jpg" || ext === ".png";
  });

  const remainingFiles = allFiles.filter(file => file !== "classification.json" && !existingFilenames.has(file));

  if (remainingFiles.length === 0) {
    console.log("All 19 images are already classified! Total items:", results.length);
    return;
  }

  console.log(`There are ${remainingFiles.length} remaining images out of ${allFiles.length} total images to analyze.`);

  const prompt = `
    Analyze this image from a grassroots Indian NGO (Soulrays Social Foundation) operating in rural Assam. 
    Classify the image into exactly ONE of the following categories:
    1. "medical": Free medical checkup camps, doctors/nurses consulting rural villagers, diagnostic clinics, distributing free medicines.
    2. "nutrition": Mid-day meals, distributing cooked hot food, children or villagers eating nutritious plates of food, kitchen cooking in bulk.
    3. "education": Computer learning labs, digital literacy class, students learning basic computer hardware or software, instructor teaching on screens.
    4. "marriage": Dignified BPL wedding ceremonies, distributing marriage gift kits (blankets, clothing, household appliances/cooking utensils) to help below-poverty-line families.
    5. "hero": Scenic view of rural Assam (Brahmaputra landscapes, sunrise over village, rivers), or an exceptionally beautiful and professional group/welcome photo showing the NGO team or beneficiaries.

    Provide a very clean, professional, and descriptive human-centric title (e.g., "Mobile Medical Consultation", "Bulk Cooking in Community Kitchen", "Digital Literacy Training Class").
    Provide a meaningful, warm, and highly professional 1-2 sentence caption explaining what is happening in the photo based on what you visually see. Make it feel dignified and representative of the NGO's actual social impact.
  `;

  for (let i = 0; i < remainingFiles.length; i++) {
    const file = remainingFiles[i];
    const filePath = path.join(IMAGES_DIR, file);
    
    console.log(`\n[${i + 1}/${remainingFiles.length}] Rate-limit spacing delay...`);
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    console.log(`Analyzing ${file} ...`);
    
    try {
      const fileBuffer = fs.readFileSync(filePath);
      const base64Data = fileBuffer.toString("base64");
      
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          {
            inlineData: {
              data: base64Data,
              mimeType: "image/jpeg"
            }
          },
          {
            text: prompt
          }
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              category: {
                type: Type.STRING,
                description: "Must be exactly one of: medical, nutrition, education, marriage, hero"
              },
              title: {
                type: Type.STRING,
                description: "A professional, descriptive title of what is happening in the photo."
              },
              caption: {
                type: Type.STRING,
                description: "A warm, clear 1-2 sentence caption describing the visual scene and social impact."
              }
            },
            required: ["category", "title", "caption"]
          }
        }
      });

      const responseText = response.text || "{}";
      const data = JSON.parse(responseText.trim());
      
      console.log(`  -> Classed as: "${data.category}" | Title: "${data.title}"`);
      
      const newItem = {
        filename: file,
        filePath: `/ngo_images/${file}`,
        category: data.category,
        title: data.title,
        caption: data.caption
      };
      
      results.push(newItem);
      
      // Save progress incrementally
      fs.writeFileSync(CLASSIFICATION_PATH, JSON.stringify(results, null, 2), "utf-8");
      
    } catch (err) {
      console.error(`  -> Failed to analyze ${file}:`, err.message || err);
    }
  }

  console.log(`\nAll remaining images processed! Total classified images: ${results.length}`);
}

main().catch(console.error);
