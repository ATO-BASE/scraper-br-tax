const axios = require('axios');

async function solveCaptcha(sitekey, pageUrl) {
  const apiKey = process.env.TWOCAPTCHA_API_KEY;

  const { data: res } = await axios.get(`http://2captcha.com/in.php?key=${apiKey}&method=userrecaptcha&googlekey=${sitekey}&pageurl=${pageUrl}`);
  const requestId = res.split('|')[1];

  console.log('🧠 CAPTCHA submitted... waiting for solution');

  while (true) {
    const { data: result } = await axios.get(`http://2captcha.com/res.php?key=${apiKey}&action=get&id=${requestId}`);
    if (result === 'CAPCHA_NOT_READY') {
      await new Promise(res => setTimeout(res, 5000));
    } else if (result.startsWith('OK|')) {
      console.log('✅ CAPTCHA solved');
      return result.split('|')[1];
    } else {
      throw new Error('❌ CAPTCHA solve failed: ' + result);
    }
  }
}

module.exports = { solveCaptcha };
