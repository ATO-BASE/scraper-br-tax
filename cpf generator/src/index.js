const { connect } = require('puppeteer-real-browser');
const {generateValidCPF} = require ('./generateValidCPF')
require('dotenv').config();

connect({ headless: false })
  .then(async ({ browser, page }) => {
    await page.goto('https://ww1.receita.fazenda.df.gov.br/cidadao/certidoes/Certidao', {
      waitUntil: 'networkidle2',
    });

    // Reload the page to ensure content is displayed
    await page.reload({ waitUntil: 'networkidle2' });

    // Define delay function
    const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

    // 1️⃣ Wait for the dropdown title to appear and click the element
    await page.waitForFunction(() => {
      return [...document.querySelectorAll('mat-panel-title')]
        .some(el => el.textContent.includes('Emissão de Certidão'));
    }, { timeout: 15000 });

    console.log('✅ Dropdown title found');

    // Click the dropdown
    await page.evaluate(() => {
      const target = [...document.querySelectorAll('mat-panel-title')]
        .find(el => el.textContent.includes('Emissão de Certidão'));
      if (target) {
        target.click();
      }
    });
    console.log('📂 Dropdown clicked');

    // Wait for UI to adjust
    await delay(1000); // 2-second delay

    // 2️⃣ Generate and fill CPF in the input field
    // const cpf = await generateValidCPF(page); // Example CPF
    const cpf = "26700009677"; // Example CPF
    console.log('🆔 Using CPF:', cpf);

    const cpfInputSelector = '#documento';
    await page.waitForSelector(cpfInputSelector);
    await page.type(cpfInputSelector, cpf);

    // Wait for the page to handle the typing action
    await page.waitForFunction(() => {
      const btn = document.querySelector('button[mat-raised-button][color="primary"]');
      return btn && !btn.disabled; // Wait until button is enabled
    }, { timeout: 120000 }); // 2-second delay

    console.log('✅ CAPTCHA solved — proceeding...');

    // 3️⃣ Click the "Gerar PDF" button with color="primary"
    const gerarButtonSelector = 'button[mat-raised-button][color="primary"] .mat-button-wrapper';
    await page.waitForSelector(gerarButtonSelector); // Wait for the button to be present
    await page.click(gerarButtonSelector); // Click the correct button
    console.log('📄 PDF request sent');

    // 4️⃣ Press Enter after clicking the button
    await delay(15000);  
    await page.keyboard.press('Enter'); // Simulate pressing the Enter key
    console.log('⏩ Enter key pressed');

    while(1){
      //this is alwasy enter key press event.
      await delay(2000);
      await page.keyboard.pres('tab');
      console.log("This is tab key press event!");
    }

    await delay(3000);

    // Save the page as a PDF (instead of using the print dialog)
    await page.pdf({
      path: 'certidao.pdf',       // File name (saved in your project folder)
      format: 'A4',
      printBackground: true
    });

    console.log('📄 PDF saved as certidao.pdf');


    // Optionally, wait to ensure the PDF link is generated or handled
    await delay(5000); // Wait 5 seconds to ensure PDF generation

  })
  .catch(error => {
    console.error(error);
  });

  //this code is Scraping Brazil government tax project!(BOT)
  //Camila !! I am learning scraping and making bot these days!!  





