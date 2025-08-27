const fs = require('fs');
const path = require('path');
const axios = require('axios');

async function downloadPDF(page) {
  try {
    const link = await page.$eval('#linkCertidao', el => el.href); // Adjust selector if needed
    const response = await axios.get(link, { responseType: 'stream' });

    const outputPath = path.resolve(__dirname, '../data/certidao.pdf');
    const writer = fs.createWriteStream(outputPath);

    response.data.pipe(writer);

    return new Promise((resolve, reject) => {
      writer.on('finish', () => {
        console.log('✅ PDF saved to:', outputPath);
        resolve();
      });
      writer.on('error', reject);
    });
  } catch (err) {
    console.error('❌ PDF download failed:', err.message);
  }
}

module.exports = { downloadPDF };
