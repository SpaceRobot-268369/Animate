<template>
  <div class="account-container">
    <button @click="goHome" class="back-button">← Back to Home</button>
    <h2>My Account</h2>

    <div class="avatar-section">
      <img :src="previewUrl || avatarUrl" alt="Avatar" class="avatar-img" />
      <br/>
      <input type="file" @change="handleAvatarChange" />
      <button type="button" @click="saveField('avatar')" :disabled="loading.avatar">
        {{ loading.avatar ? 'Uploading...' : 'Save Avatar' }}
      </button>
    </div>
    <br/>
    <form class="userform">
      <div class="form-group">
        <label>Username:</label>
        <input v-model="form.username" type="text" required />
        <br/>
        <button type="button" @click="saveField('username')" :disabled="loading.username">
          {{ loading.username ? 'Saving...' : 'Save Username' }}
        </button>
      </div>

      <div class="form-group">
        <label>Description:</label>
        <textarea v-model="form.description" rows="3"></textarea>
        <button type="button" @click="saveField('description')" :disabled="loading.description">
          {{ loading.description ? 'Saving...' : 'Save Description' }}
        </button>
      </div>

      <div class="form-group">
        <label>New Password:</label>
        <input v-model="form.password" type="password" />
        <p v-if="form.password && !validPassword" style="color:red; font-size:0.9em;">
          Password must include uppercase, lowercase, digit, and be at least 5 chars.
        </p>
        <input v-model="form.confirmPassword" type="password" placeholder="Confirm Password" />
        <button
          v-if="form.password"
          type="button"
          @click="saveField('password')"
          :disabled="loading.password || !validPassword || form.password !== form.confirmPassword"
        >
          {{ loading.password ? 'Saving...' : 'Save Password' }}
        </button>
      </div>

      <div class="form-group mfa-section">
        <label>Two-Factor Authentication:</label>
        <button type="button" v-if="!mfaEnabled" @click="startMfaSetup">Enable 2FA</button>
        <button type="button" v-else @click="startMfaDisable">Disable 2FA</button>
      </div>

      <!-- MFA Modal Overlay -->
      <div v-if="pendingAction" class="mfa-modal">
        <div class="mfa-content">
          <div v-if="pendingAction === 'setup'" class="mfa-setup-section">
            <h3>Scan this QR code</h3>
            <img v-if="qrUrl" :src="qrUrl" alt="MFA QR Code" class="mfa-qr"/>
            <input v-model="mfaToken" placeholder="Enter code from app" class="mfa-input"/>
            <button type="button" @click="confirmMfaAction">Verify & Enable</button>
            <button type="button" @click="resetMfaModal">Cancel</button>
          </div>
          <div v-if="pendingAction === 'disable'" class="mfa-disable-section">
            <p>Please enter your current code to disable MFA:</p>
            <input v-model="mfaToken" placeholder="123456" class="mfa-input"/>
            <button type="button" @click="confirmMfaAction">Disable 2FA</button>
            <button type="button" @click="resetMfaModal">Cancel</button>
          </div>
        </div>
      </div>
    </form>
  </div>
  <Footer />

</template>
<script setup>
import { ref, reactive, computed, onMounted } from 'vue';
import Footer from './footer.vue';

const baseURL = import.meta.env.VITE_API_BASE_URL;

const avatarUrl = ref('');
const previewUrl = ref(null);
const form = reactive({
  username: '',
  description: '',
  password: '',
  confirmPassword: '',
  avatar: null
});
const loading = reactive({
  username: false,
  description: false,
  password: false,
  avatar: false
});
const mfaEnabled = ref(false);
const qrUrl = ref('');
const pendingAction = ref(null);
const mfaToken = ref('');

const validPassword = computed(() =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{5,}$/.test(form.password)
);

function handleAvatarChange(e) {
  const file = e.target.files[0];
  if (file) {
    previewUrl.value = URL.createObjectURL(file);
    form.avatar = file;
  }
}

async function saveField(field) {
  const formData = new FormData();
  if (field === 'avatar' && form.avatar) {
    formData.append('avatar', form.avatar);
  } else if (field === 'password') {
    formData.append('password', form.password);
  } else {
    formData.append(field, form[field]);
  }

  loading[field] = true;
  try {
    const res = await fetch(`${baseURL}/api/profile`, {
      method: 'POST',
      body: formData,
      credentials: 'include'
    });
    const data = await res.json();
    alert(data.message || `${field} saved!`);
    if (field === 'password') {
      form.password = '';
      form.confirmPassword = '';
    }
  } catch (err) {
    console.error(err);
    alert('Failed to save ' + field);
  } finally {
    loading[field] = false;
  }
}

function goHome() {
  window.location.href = '/home';
}

async function loadUserProfile() {
  const res = await fetch(`${baseURL}/api/profile`, { credentials: 'include' });
  const data = await res.json();
  form.username = data.username;
  form.description = data.description;
  if (data.avatar) {
    avatarUrl.value = data.avatar.startsWith('http')
      ? data.avatar
      : `${baseURL}/uploads/avatars/${data.avatar}`;
  } else {
    avatarUrl.value = '/guest.png';
  }
}

async function loadMfaStatus() {
  const res = await fetch(`${baseURL}/api/mfa/status`, { credentials: 'include' });
  const { enabled } = await res.json();
  mfaEnabled.value = enabled;
}

async function startMfaSetup() {
  pendingAction.value = 'setup';
  const res = await fetch(`${baseURL}/api/mfa/setup`, {
    method: 'POST',
    credentials: 'include'
  });
  const data = await res.json();
  qrUrl.value = data.qrUrl;
}

function startMfaDisable() {
  pendingAction.value = 'disable';
}

async function confirmMfaAction() {
  const url =
    pendingAction.value === 'setup'
      ? `${baseURL}/api/mfa/enable`
      : `${baseURL}/api/mfa/disable`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ token: mfaToken.value })
  });
  const data = await res.json();
  if (data.success) {
    mfaEnabled.value = pendingAction.value === 'setup';
    resetMfaModal();
    alert(`MFA ${mfaEnabled.value ? 'enabled' : 'disabled'}!`);
  } else {
    alert('Invalid code, please try again.');
  }
}

function resetMfaModal() {
  pendingAction.value = null;
  qrUrl.value = '';
  mfaToken.value = '';
}

onMounted(() => {
  loadUserProfile();
  loadMfaStatus();
});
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

.dark .avatar-section{

  color:white;




}

.dark .userform .form-group label{
  color:white;


}

.dark input{
  background-color: #1f2937;

}
.dark textarea{
background-color: #1f2937;



}

</style>
