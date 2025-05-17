let captchaText = generateCaptcha(); // 可变
drawCaptcha(captchaText);

// 点验证码自动刷新
document.getElementById('captcha').addEventListener('click', () => {
  captchaText = generateCaptcha();
  drawCaptcha(captchaText);
});

// 表单提交验证
document.getElementById('register-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const userCaptcha = document.getElementById('captcha-input').value.trim();

  if (userCaptcha !== captchaText) {
    alert('❌ CAPTCHA incorrect! Try again.');
    captchaText = generateCaptcha(); // 错误时刷新
    drawCaptcha(captchaText);
    return;
  }

  alert('✅ Registration successful (client-side)!');
  // TODO: 发送 AJAX 请求到服务器进行注册
});

// 随机验证码生成
function generateCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let code = '';
  for (let i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// 绘图
function drawCaptcha(text) {
  const canvas = document.getElementById('captcha');
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f3e8ff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = '24px sans-serif';
  ctx.fillStyle = '#7c3aed';
  ctx.fillText(text, 10, 30);
}
