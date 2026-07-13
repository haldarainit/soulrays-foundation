import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const imgDir = path.join(process.cwd(), 'public', 'ngo_images');
const outputTsFile = path.join(process.cwd(), 'src', 'images.ts');

console.log('Compacting and converting NGO images to Base64 TS module...');

const files = fs.readdirSync(imgDir).filter(f => {
  const ext = path.extname(f).toLowerCase();
  return ext === '.jpeg' || ext === '.jpg' || ext === '.png';
});

console.log(`Found ${files.length} images in ${imgDir}`);

let base64Map = {};
let totalOriginalSize = 0;
let totalCompressedSize = 0;

files.forEach(file => {
  const filePath = path.join(imgDir, file);
  const origStats = fs.statSync(filePath);
  totalOriginalSize += origStats.size;

  // Temporary path for compressed image
  const tempPath = path.join(process.cwd(), `temp_${file}`);

  try {
    // Resize to max 800px wide/high and 70% quality using ImageMagick
    execSync(`convert "${filePath}" -resize "800x800>" -quality 70 "${tempPath}"`);
    
    const compStats = fs.statSync(tempPath);
    totalCompressedSize += compStats.size;

    console.log(`- ${file}: ${(origStats.size / 1024).toFixed(1)} KB -> ${(compStats.size / 1024).toFixed(1)} KB`);

    // Read compressed file as Base64
    const buffer = fs.readFileSync(tempPath);
    const base64 = buffer.toString('base64');
    
    // Key will be the web path e.g. /ngo_images/name.jpeg
    const webPath = `/ngo_images/${file}`;
    base64Map[webPath] = `data:image/jpeg;base64,${base64}`;

    // Clean up temporary file
    fs.unlinkSync(tempPath);
  } catch (error) {
    console.error(`Failed to process ${file}:`, error);
    // Fallback: use original file if compression failed
    const buffer = fs.readFileSync(filePath);
    const base64 = buffer.toString('base64');
    const webPath = `/ngo_images/${file}`;
    base64Map[webPath] = `data:image/jpeg;base64,${base64}`;
    totalCompressedSize += origStats.size;
  }
});

// Write the src/images.ts file
const tsContent = `// Automatically generated Base64 images module to prevent GitHub/Vercel binary file corruptions.
// Total compressed assets size: ${(totalCompressedSize / 1024).toFixed(1)} KB

export const base64Images: Record<string, string> = ${JSON.stringify(base64Map, null, 2)};
`;

fs.writeFileSync(outputTsFile, tsContent, 'utf-8');

console.log('\nSUCCESS!');
console.log(`Original total size: ${(totalOriginalSize / 1024 / 1024).toFixed(2)} MB`);
console.log(`Compressed total size: ${(totalCompressedSize / 1024 / 1024).toFixed(2)} MB`);
console.log(`Written to ${outputTsFile}`);
