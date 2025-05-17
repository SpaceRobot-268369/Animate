<template>
  <div class="container">
    <div class="form-card">
      <img src="/logo.webp" alt="AniMate Logo" class="logo" />
      <h2>Create Your AniMate Account</h2>
      <form @submit.prevent="handleSubmit" enctype="multipart/form-data">
        <input v-model="form.username" type="text" name="username" placeholder="Username" required />
        <input v-model="form.email" type="email" name="email" placeholder="Email" required />
        <input v-model="form.password" type="password" name="password" placeholder="Password" required />
        <input v-model="form.confirmPassword" type="password" name="confirmPassword" placeholder="Re-enter the Password" required />
        <input ref="avatar" type="file" name="avatar" accept="image/*" />

        <div class="captcha-group">
          <canvas
            id="captcha"
            width="120"
            height="40"
            title="Click to refresh"
            @click="refreshCaptcha"
          ></canvas>
          <input
            v-model="form.captchaInput"
            type="text"
            class="captcha-input"
            placeholder="Enter CAPTCHA"
            required
          />
        </div>

        <button type="submit">Register</button>
        <a href="/login" class="back-link">← Back to Login</a>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Register',
  data() {
    return {
      form: {
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        captchaInput: '',
      },
      captchaText: '',
    };
  },
  mounted() {
    this.refreshCaptcha();
  },
  methods: {
    generateCaptcha() {
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
      let code = '';
      for (let i = 0; i < 5; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return code;
    },
    drawCaptcha(text) {
      const canvas = document.getElementById('captcha');
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#f3e8ff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = '24px sans-serif';
      ctx.fillStyle = '#7c3aed';
      ctx.fillText(text, 10, 30);
    },
    refreshCaptcha() {
      this.captchaText = this.generateCaptcha();
      this.drawCaptcha(this.captchaText);
    },
    async handleSubmit() {
      if (this.form.captchaInput.trim() !== this.captchaText) {
        alert('❌ CAPTCHA incorrect! Try again.');
        this.refreshCaptcha();
        return;
      }

      if (this.form.password !== this.form.confirmPassword) {
        alert('❌ Passwords do not match!');
        return;
      }

      const formData = new FormData();
      formData.append('username', this.form.username);
      formData.append('email', this.form.email);
      formData.append('password', this.form.password);
      formData.append('confirmPassword', this.form.confirmPassword);
      if (this.$refs.avatar.files[0]) {
        formData.append('avatar', this.$refs.avatar.files[0]);
      }

      try {
        const response = await fetch('http://localhost:5000/api/auth/register', {
          method: 'POST',
          body: formData,
        });

        const result = await response.json();
        if (response.ok) {
          alert('✅ Registered successfully!');
          this.$router.push('/');
        } else {
          alert('⚠️ Register failed: ' + result.error);
          this.refreshCaptcha();
        }
      } catch (err) {
        console.error('Registration error:', err);
        alert('❌ Failed to connect to server.');
      }
    },
  },
};
</script>

<style scoped>
@import './signup.css';
</style>