const captchaText = generateCaptcha();

drawCaptcha(captchaText);

document.getElementById('register-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const userCaptcha = document.getElementById('captcha-input').value.trim();

  if (userCaptcha !== captchaText) {
    alert('❌ CAPTCHA incorrect! Try again.');
    return;
  }

  alert('✅ Registration successful (client-side)!');
  // TODO: 发送 AJAX 请求到服务器进行注册
});

// 随机验证码生成（4个字母+数字）
function generateCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let code = '';
  for (let i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function drawCaptcha(text) {
  const canvas = document.getElementById('captcha');
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f3e8ff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = '24px sans-serif';
  ctx.fillStyle = '#7c3aed';
  ctx.fillText(text, 10, 30);
}
