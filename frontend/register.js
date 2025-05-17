let captchaText = generateCaptcha();
drawCaptcha(captchaText);

document.getElementById('captcha').addEventListener('click', () => {
  captchaText = generateCaptcha();
  drawCaptcha(captchaText);
});

document.getElementById('register-form').addEventListener('submit', async function (e) {
  e.preventDefault();
  const userCaptcha = document.getElementById('captcha-input').value.trim();

  if (userCaptcha !== captchaText) {
    alert('❌ CAPTCHA incorrect! Try again.');
    captchaText = generateCaptcha();
    drawCaptcha(captchaText);
    return;
  }

  const form = e.target;
  const formData = new FormData(form);

  const password = form.querySelector('[name="password"]').value;
  const confirm = form.querySelector('[name="confirmPassword"]').value;
  if (password !== confirm) {
    alert('❌ Passwords do not match!');
    return;
  }

  try {
    const response = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      body: formData,
    });

    const result = await response.json();
    if (response.ok) {
      alert('✅ Registered successfully!');
      window.location.href = 'index.html';
    } else {
      alert('⚠️ Register failed: ' + result.error);
      captchaText = generateCaptcha();
      drawCaptcha(captchaText);
    }
  } catch (err) {
    console.error('Registration error:', err);
    alert('❌ Failed to connect to server.');
  }
});

// 生成和绘制 CAPTCHA 的代码保留不变：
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
