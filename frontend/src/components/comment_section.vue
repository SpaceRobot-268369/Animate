<template>
  <div class="comment-section">
    <h2 class="section-title">Comments</h2>

    <div v-for="comment in parentComments" :key="comment.comment_id" class="comment-item">
      <p>
        <strong>{{ comment.username }}:</strong>
        <span :class="{ suspended: comment.isSuspended }">
          {{ comment.isSuspended ? '[Suspended]' : comment.comment_text }}
        </span>
      </p>

      
      <div v-for="reply in getReplies(comment.comment_id)" :key="reply.comment_id" class="reply">
        <p>
          ↳ <strong>{{ reply.username }}:</strong>
          <span :class="{ suspended: reply.isSuspended }">
            {{ reply.isSuspended ? '[Suspended]' : reply.comment_text }}
          </span>
        </p>
      </div>

      
      <div class="reply-box">
        <input
          v-model="replyInputs[comment.comment_id]"
          :placeholder="`Reply to ${comment.username}...`"
        />
        <button @click="submitReply(comment.comment_id)">Reply</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref ,computed,onMounted} from 'vue'
import axios from 'axios'

// 
const isAdmin = false

const comments = ref([])

const currentUser = ref(null)

onMounted(async () => {
  try {
    const res = await axios.get('/api/current_user', {
      headers: {
        'x-user-id': localStorage.getItem('user_id') 
      }
    })
    currentUser.value = res.data
    console.log('目前使用者：', currentUser.value)
  } catch (err) {
    console.error('無法取得使用者資訊', err)
  }
})

const fetchComments = async (noteId) => {
  try {
    const res = await axios.get(`/api/comments/${noteId}`)
    
    comments.value = Array.isArray(res.data) ? res.data : []
  } catch (err) {
    console.error('Failed to fetch comments', err)
  }
}

const parentComments = computed(() =>
  comments.value.filter((c) => c.parent_id === null || c.parent_id === 'null')
)
const getReplies = (parentId) => {
  return comments.value.filter((c) => c.parent_id === parentId)
}
// 你可以根據實際 noteId 傳入
onMounted(() => {
  fetchComments('n1')
})
</script>

<style scoped>
.comment-section {
  padding: 1rem;
  background-color: #1e1e2f;
  border-radius: 8px;
  max-width: 800px;
  margin: 0 auto;
}

.section-title {
  font-size: 1.4rem;
  font-weight: bold;
  color: #00ffff;
  margin-bottom: 1rem;
  border-bottom: 1px solid #444;
  padding-bottom: 0.5rem;
}

.comment-item {
  margin-bottom: 1.2rem;
  padding-bottom: 0.8rem;
  border-bottom: 1px solid #333;
}

.suspended {
  color: #888;
  font-style: italic;
}

.suspend-btn {
  margin-top: 0.4rem;
  background-color: #e74c3c;
  color: #fff;
  padding: 0.35rem 0.75rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.85rem;
}

.suspend-btn:hover {
  background-color: #c0392b;
}
</style>