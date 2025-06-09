<template>
  <div class="account-container">
    <button @click="goHome" class="back-button">← Back to Home</button>
    <h2>My Account</h2>

    <div class="avatar-section">
      <img :src="previewUrl || avatarUrl" alt="Avatar" class="avatar-img" />
      <br />
      <input class ="avasel" type="file" @change="handleAvatarChange" />
    </div>
    <hr />
    <form @submit.prevent="updateProfile" class="userform">
      <div class="form-group">
        <label>Username:</label>
        <input v-model="form.username" type="text" required />
      </div>

      <div class="form-group">
        <label>Description:</label>
        <textarea v-model="form.description" rows="3" />
      </div>

      <div class="form-group">
        <label>New Password:</label>
        <input v-model="form.password" type="password" />
      </div>

      <div class="form-group">
        <label>Confirm Password:</label>
        <input v-model="form.confirmPassword" type="password" />
      </div>

      <button type="submit">Save</button>
    </form>
  </div>
  <Footer />
</template>
<script setup>
import Footer from './footer.vue'
</script>

<script>
export default {
  data() {
    return {
      avatarUrl: '', // 初始头像链接（从服务器拉）
      previewUrl: null,
      form: {
        username: '',
        description: '',
        password: '',
        confirmPassword: '',
      },
    };
  },
  mounted() {
    // 初始化加载用户信息
    fetch('http://localhost:3000/api/profile', { credentials: 'include' })
  .then(res => res.json())
  .then(data => {
    this.form.username = data.username;
    this.form.description = data.description;
    if (data.avatar) {
      this.avatarUrl = data.avatar.startsWith('http')
        ? data.avatar
        : `http://localhost:3000/uploads/avatars/${data.avatar}`;
    } else {
     this.avatarUrl = '/guest.png';
   }
  });
  },
  methods: {
    handleAvatarChange(e) {
      const file = e.target.files[0];
      if (file) {
        this.previewUrl = URL.createObjectURL(file);
        this.form.avatar = file;
      }
    },
    async updateProfile() {
      if (this.form.password && this.form.password !== this.form.confirmPassword) {
        alert('Passwords do not match');
        return;
      }

      const formData = new FormData();
      formData.append('username', this.form.username);
      formData.append('description', this.form.description);
      if (this.form.password) formData.append('password', this.form.password);
      if (this.form.avatar) formData.append('avatar', this.form.avatar);

      try {
        const res = await fetch('http://localhost:3000/api/profile', {
          method: 'POST',
          body: formData,
          credentials: 'include'
        });
        const data = await res.json();
        alert(data.message || 'Profile updated!');
        window.location.href = '/home';
      } catch (err) {
        console.error(err);
        alert('Failed to update profile.');
      }
    },
    goHome() {
      window.location.href = '/home';
    },
  },
};
</script>

<style scoped>
.account-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 40px 20px;
  min-height: 100vh
}

.avatar-img {
  width: 100px;
  border-radius: 50%;
  margin-bottom: 10px;
}

.form-group {
  margin-bottom: 15px;
}

.back-button {
  margin-bottom: 15px;
  padding: 6px 12px;
  background-color: #eee;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  text-decoration: underline;
}
form {
  background-color: #fff;
  padding: 24px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.dark .userform{


  background-color: #2a2a2a;
}

.dark .account-container h2{
  color:white;
}

.dark .avasel{

  color:white;




}

.dark .userform .form-group label{
  color:white;



}


</style>