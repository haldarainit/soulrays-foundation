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

async function main() {
  console.log("Starting NGO image analysis with Gemini API in JS...");
  
  if (!fs.existsSync(IMAGES_DIR)) {
    console.error(`Error: Directory ${IMAGES_DIR} does not exist.`);
    process.exit(1);
  }

  const files = fs.readdirSync(IMAGES_DIR).filter(file => {
    const ext = path.extname(file).toLowerCase();
    return ext === ".jpeg" || ext === ".jpg" || ext === ".png";
  });

  if (files.length === 0) {
    console.log("No images found in public/ngo_images/.");
    return;
  }

  console.log(`Found ${files.length} images to analyze.`);
  const results = [];

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    // Skip if it's the classification.json itself
    if (file === "classification.json") continue;
    
    const filePath = path.join(IMAGES_DIR, file);
    console.log(`[${i + 1}/${files.length}] Analyzing ${file}...`);
    
    try {
      const fileBuffer = fs.readFileSync(filePath);
      const base64Data = fileBuffer.toString("base64");
      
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
      results.push({
        filename: file,
        filePath: `/ngo_images/${file}`,
        category: data.category,
        title: data.title,
        caption: data.caption
      });
      
    } catch (err) {
      console.error(`  -> Failed to analyze ${file}:`, err);
    }
  }

  const outPath = path.join(IMAGES_DIR, "classification.json");
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2), "utf-8");
  console.log(`\nAnalysis completed! Classification saved to ${outPath}`);
}

main().catch(console.error);
