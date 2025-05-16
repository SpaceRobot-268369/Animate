document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
  
    console.log('Login submitted:', { email, password });
  
    // TODO: 发送 AJAX 请求到你的 Express 后端进行验证
  });
  