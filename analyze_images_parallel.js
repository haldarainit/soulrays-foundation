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

// Helper with exponential backoff and model fallbacks
async function analyzeImageWithRetry(base64Data, fileName, index, total) {
  const models = ["gemini-2.5-flash", "gemini-1.5-flash", "gemini-2.5-pro"];
  const maxRetries = 3;
  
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

  for (let modelIndex = 0; modelIndex < models.length; modelIndex++) {
    const modelName = models[modelIndex];
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`[Attempt ${attempt} - ${modelName}] Analyzing ${fileName}...`);
        
        const response = await ai.models.generateContent({
          model: modelName,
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
        
        console.log(`[Success ${index}/${total}] ${fileName} -> Category: "${data.category}" | Title: "${data.title}"`);
        return {
          filename: fileName,
          filePath: `/ngo_images/${fileName}`,
          category: data.category,
          title: data.title,
          caption: data.caption
        };
        
      } catch (err) {
        console.warn(`[Warn] Attempt ${attempt} failed for ${fileName} on ${modelName}:`, err.message || err);
        if (attempt < maxRetries) {
          // exponential wait
          const waitTime = attempt * 1500;
          await new Promise(resolve => setTimeout(resolve, waitTime));
        }
      }
    }
  }
  
  throw new Error(`Failed to analyze ${fileName} after trying all fallback models and retries.`);
}

async function main() {
  console.log("Starting parallel NGO image analysis with fallbacks...");
  
  if (!fs.existsSync(IMAGES_DIR)) {
    console.error(`Error: Directory ${IMAGES_DIR} does not exist.`);
    process.exit(1);
  }

  const files = fs.readdirSync(IMAGES_DIR).filter(file => {
    const ext = path.extname(file).toLowerCase();
    return ext === ".jpeg" || ext === ".jpg" || ext === ".png";
  });

  const filesToProcess = files.filter(file => file !== "classification.json");

  if (filesToProcess.length === 0) {
    console.log("No images found in public/ngo_images/.");
    return;
  }

  console.log(`Found ${filesToProcess.length} images to analyze concurrently.`);
  
  // To avoid hitting rate limits too hard, let's process in batches of 5 concurrently
  const results = [];
  const batchSize = 5;
  
  for (let i = 0; i < filesToProcess.length; i += batchSize) {
    const batch = filesToProcess.slice(i, i + batchSize);
    console.log(`\nProcessing batch ${Math.floor(i / batchSize) + 1} of ${Math.ceil(filesToProcess.length / batchSize)} (size: ${batch.length})...`);
    
    const batchPromises = batch.map(async (file, batchIdx) => {
      const idx = i + batchIdx + 1;
      const filePath = path.join(IMAGES_DIR, file);
      const fileBuffer = fs.readFileSync(filePath);
      const base64Data = fileBuffer.toString("base64");
      
      try {
        const res = await analyzeImageWithRetry(base64Data, file, idx, filesToProcess.length);
        return res;
      } catch (e) {
        console.error(`[Error] Completely failed to analyze ${file}:`, e);
        return null;
      }
    });
    
    const batchResults = await Promise.all(batchPromises);
    batchResults.forEach(r => {
      if (r !== null) results.push(r);
    });
  }

  const outPath = path.join(IMAGES_DIR, "classification.json");
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2), "utf-8");
  console.log(`\nAnalysis completed! Classified ${results.length} of ${filesToProcess.length} images successfully. Saved to ${outPath}`);
}

main().catch(console.error);
