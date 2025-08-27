async function generateValidCPF(page) {
  const cpfModule = await import('gerador-validador-cpf');
  const raw = cpfModule.generate(false);

  console.log('📄 Generated CPF:', raw);

  // Take a screenshot for debugging
  await page.screenshot({ path: 'cpf_field_debug.png' });

  try {
    // Wait for the CPF input field to be present (timeout: 60s)
    await page.waitForSelector('#documento', { timeout: 60000 });
    await page.type('#documento', raw);
  } catch (err) {
    console.error('❌ Could not find CPF field (#documento). See cpf_field_debug.png for page state.');
    throw err;
  }
}

module.exports = { generateValidCPF };
