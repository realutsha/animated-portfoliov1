const fs = require('fs');
const path = require('path');

const sequenceDir = path.join(__dirname, 'public', 'sequence');
const outputFile = path.join(__dirname, 'src', 'app', 'sequence_mapping.json');

try {
  const files = fs.readdirSync(sequenceDir);
  
  // Filter for files matching frame_xxx_delay-xx.jpg
  const frameFiles = files.filter(file => /^frame_\d{3}_delay-.*\.jpg$/.test(file));
  
  // Sort files by their frame index
  frameFiles.sort((a, b) => {
    const aMatch = a.match(/^frame_(\d{3})_/);
    const bMatch = b.match(/^frame_(\d{3})_/);
    const aIndex = aMatch ? parseInt(aMatch[1], 10) : 0;
    const bIndex = bMatch ? parseInt(bMatch[1], 10) : 0;
    return aIndex - bIndex;
  });
  
  console.log(`Found ${frameFiles.length} frame files. First: ${frameFiles[0]}, Last: ${frameFiles[frameFiles.length - 1]}`);
  
  fs.writeFileSync(outputFile, JSON.stringify(frameFiles, null, 2));
  console.log(`Successfully wrote mapping to ${outputFile}`);
} catch (error) {
  console.error('Error generating sequence mapping:', error);
  process.exit(1);
}
