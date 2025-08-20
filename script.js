document.getElementById('generateBtn').addEventListener('click', generateUserAgent);
document.getElementById('copyBtn').addEventListener('click', copyUserAgent);
document.getElementById('validateBtn').addEventListener('click', validateUserAgent);

function generateUserAgent() {
  const device = document.getElementById('device').value;
  const browser = document.getElementById('browser').value;
  const os = document.getElementById('os').value;

  let userAgent = '';

  // iPhone
  if (device === 'iPhone 18.6.1') {
    userAgent = `Mozilla/5.0 (iPhone; CPU iPhone OS ${os.replace('iOS ', '')} like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22D72 [FBAN/FBIOS;FBAV/508.1.0.72.95;FBBV/720370353;FBDV/iPhone16,2;FBMD/iPhone;FBSN/iOS;FBSV/${os};FBSS/3;FBID/phone;FBLC/es_LA;FBOP/5;FBRV/721641909;IABMV/1]`;
  } 
  // Samsung Galaxy
  else if (device === 'Samsung Galaxy') {
    userAgent = `Mozilla/5.0 (Linux; Android 12; SM-G973U1 Build/SP1A.210812.016; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/135.0.7049.113 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/507.0.0.55.109;]`;
  }
  // Google Pixel
  else if (device === 'Google Pixel') {
    userAgent = `Mozilla/5.0 (Linux; Android 13; Google Pixel) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/507.0.0.55.109;]`;
  }
  // OnePlus
  else if (device === 'OnePlus') {
    userAgent = `Mozilla/5.0 (Linux; Android 12; OnePlus) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/507.0.0.55.109;]`;
  }
  // Xiaomi
  else if (device === 'Xiaomi') {
    userAgent = `Mozilla/5.0 (Linux; Android 12; Xiaomi) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/507.0.0.55.109;]`;
  }

  document.getElementById('userAgent').value = userAgent;
}

function copyUserAgent() {
  const userAgent = document.getElementById('userAgent');
  userAgent.select();
  document.execCommand('copy');
}

function validateUserAgent() {
  const userAgent = document.getElementById('userAgent').value;
  const validationMessage = document.getElementById('validationResult');

  if (userAgent.length > 0 && userAgent.includes('Mozilla') && userAgent.includes('AppleWebKit')) {
    validationMessage.textContent = 'User-Agent is valid!';
    validationMessage.style.color = 'green';
  } else {
    validationMessage.textContent = 'User-Agent is invalid!';
    validationMessage.style.color = 'red';
  }
}
