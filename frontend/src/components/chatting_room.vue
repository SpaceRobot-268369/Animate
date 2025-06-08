<!-- prerequisite: npm install socket.io-client -->

<template>
  <div>
    <HomeNav/>
  </div>
  <div class="chat-root">
    <div class="chat-header">Chat Room</div>
    <div class="chat-messages" ref="msgBox">
      <div
        v-for="(msg, idx) in messages"
        :key="idx"
        :class="['chat-message', msg.self ? 'self' : 'other']"
      >
        <span class="username" v-if="!msg.self">{{ msg.username || 'Guest' }}</span>
        <span class="msg-text">{{ msg.text }}</span>
      </div>
    </div>
    <form class="chat-form" @submit.prevent="sendMsg">
      <input
        v-model="message"
        type="text"
        placeholder="Type your message..."
        class="chat-input"
      />
      <button type="submit" class="chat-send">Send</button>
    </form>
  </div>
  <div>
    <Footer/>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { io } from 'socket.io-client'
import HomeNav from "./HomeNav.vue"
import Footer from "./footer.vue"

// Generate a random username for demonstration
var username = ref('')

const socket = io('http://localhost:3000') // Change to your backend port if needed

const messages = ref([])
const message = ref('')
const msgBox = ref(null)

onMounted(() => {
    document.title = "Chat Room"

    username.value = get_user_name
    socket.on('chat message', (msg) => {
    // Mark messages as self or other
    var isSelf = msg.username === username.value
    if (username.value === 'guest') {
        isSelf = false
    }
    messages.value.push({ ...msg, self: isSelf })

    // Auto-scroll
    nextTick(() => {
        if (msgBox.value) msgBox.value.scrollTop = msgBox.value.scrollHeight
    })
    })
})

function sendMsg() {
  if (message.value.trim() !== '') {
    const msgObj = {
      text: message.value,
      username: username,
    }
    // Add self message locally for instant feedback
    messages.value.push({ ...msgObj, self: true })
    socket.emit('chat message', msgObj)
    message.value = ''
    nextTick(() => {
      if (msgBox.value) msgBox.value.scrollTop = msgBox.value.scrollHeight
    })
  }
}

async function get_user_name(){
    fetch('http://localhost:3000/chatting/get_username', {
    method: 'GET',
    credentials: 'include'
    })
    .then(res => res.json())
    .then(data => {
        return data.username
    })
    .catch(err => {
        console.error('❌ Failed to fetch session:', err);
    });
}

</script>

<style scoped>
@import './chatting_room.css';
</style>

<!-- No style here, styles in separate file -->