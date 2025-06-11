<!-- prerequisite: npm install socket.io-client -->

<template>
  <HomeNav />
    <div class="chat-root">
      <div class="chat-header">
        <!-- <h2>Chat Room</h2>-->
        <h3 v-if="username == 'guest'">Welcome Guest - {{ self_id }} !</h3>
        <h3 v-else>Welcome {{ username }} !</h3>
      </div>
      <div class="chat-messages" ref="msgBox">
        <div
          v-for="(msg, idx) in messages"
          :key="idx"
          :class="['chat-message', msg.self ? 'self' : 'other']"
        >
          <!-- Show username ONLY for others -->
          <span class="username" v-if="!msg.self">
            <template v-if="msg.username !== 'guest'">
              {{ msg.username }}
            </template>
            <template v-else>
              Guest - {{ msg.id }}
            </template>
          </span>

          <!-- Message text -->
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

  <Footer />
</template>





<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { io } from 'socket.io-client'
import HomeNav from "./HomeNav.vue"
import Footer from "./footer.vue"
const baseURL = import.meta.env.VITE_API_BASE_URL;

// Generate a random username for demonstration
var username = ref('')

const socket = io(`${baseURL}`) // Change to your backend port if needed

const messages = ref([])
const message = ref('')
const msgBox = ref(null)
const self_id = ref('')

onMounted(async () => {
    document.title = "Chat Room";

    username.value = await get_user_name(); // Assume this is set elsewhere (string like "Alice")

    // First: Get your own socket id when connected
    socket.on('your_id', (id) => {
      setTimeout(() => {
        self_id.value = id;
        console.log('✅ My socket id is:', id);
      }, 1000); // Wait 1 second
    });

    // Listen for incoming chat messages
    socket.on('chat message', (data) => {
        const { id, message } = data;
        message["id"] = id;

        // Mark whether it's sent by me
        let isSelf = (id === self_id.value);
        if (isSelf) {
            message["self"] = true; // Add self flag to message
        } else {
            message["self"] = false; // Not self
        }

        messages.value.push({ ...message, self: isSelf});
        // console.log("myself id:", self_id.value, "isSelf:", isSelf);
        console.log('Received message:', message, 'from id:', id);
        console.log('All messages:', messages.value);

        // Auto-scroll
        nextTick(() => {
            if (msgBox.value) msgBox.value.scrollTop = msgBox.value.scrollHeight;
        });
    });
});

function sendMsg() {
  if (message.value.trim() !== '') {
    const msgObj = {
      text: message.value,
      username: username.value,
    }
    // Add self message locally for instant feedback
    // messages.value.push({ ...msgObj, id: self_id.value, self: true });
    socket.emit('chat message', msgObj)
    message.value = ''
    nextTick(() => {
      if (msgBox.value) msgBox.value.scrollTop = msgBox.value.scrollHeight
    })
  }
}

async function get_user_name(){
    try {
        const res = await fetch(`${baseURL}/chatting/get_username`, {
            method: 'GET',
            credentials: 'include'
        });
        const data = await res.json();
        return data.username;
    } catch (err) {
        console.error('❌ Failed to fetch session:', err);
    }
}

</script>

<style scoped>
@import './chatting_room.css';
</style>

<!-- No style here, styles in separate file -->