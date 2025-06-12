<template>
  <div class="comment-section">
    <h2 class="section-title">Comments</h2>

    
    <div class="new-comment">
      <textarea 
        v-model="newContent"
        placeholder="How about this show!"
        rows="3"
      ></textarea>
      <button @click="submitComment" class="postbtn">POST</button>
    </div>

    
    <div 
      v-for="comment in comments.filter(c => !c.reply_id)" 
      :key="comment.id" 
      class="comment-item"
    >
      <p class="commentpara">
        <strong>{{ comment.username }}:</strong>
        <span :class="{ suspended: comment.isSuspended }">
          {{ comment.isSuspended ? '[Suspended]' : comment.content }}
        </span>
      </p>
      <div class="comment-actions">
        <button v-if="isAdmin && !comment.isSuspended" class="suspend-btn" @click="suspendComment(comment.id)">
          Suspend
        </button>
        <button v-if="!comment.isSuspended" class="reply-btn" @click="startReply(comment.id)">
          Reply
        </button>
      </div>
      
      <!-- Reply input box -->
      <div v-if="replyingTo === comment.id" class="reply-box">
        <textarea v-model="replyContent" placeholder="Write a reply..." rows="2"></textarea>
        <button @click="submitReply(comment.id)">Post Reply</button>
        <button @click="cancelReply()">Cancel</button>
      </div>

      <!-- Render replies -->
      <div 
        v-for="reply in comments.filter(c => c.reply_id === comment.id)" 
        :key="reply.id" 
        class="reply-item"
      >
        <p class="commentpara">
          <strong>{{ reply.username }}:</strong>
          <span :class="{ suspended: reply.isSuspended }">
            {{ reply.isSuspended ? '[Suspended]' : reply.content }}
          </span>
        </p>
        <button v-if="isAdmin && !reply.isSuspended" class="suspend-btn" @click="suspendComment(reply.id)">
          Suspend
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
const baseURL = import.meta.env.VITE_API_BASE_URL;

// 接收父组件传入的 animeId
const props = defineProps({
  animeId: {
    type: Number,
    required: false
  }
});

// 允许通过 props 传递 animeId，否则从 URL 路径解析
let animeIdValue = props.animeId;
if (!animeIdValue) {
  const segments = window.location.pathname.split('/');
  const last = segments.pop() || segments.pop(); // handle trailing slash
  animeIdValue = parseInt(last, 10);
}

// 管理员标识（真环境可从 store 或 session 中获取）
const isAdmin = ref(false);

// Fetch current user session status to determine admin rights
async function fetchAuthStatus() {
  try {
    const res = await fetch(`${baseURL}/api/auth/status`, {
      credentials: 'include'
    });
    const data = await res.json();
    isAdmin.value = data.user?.admin || false;
  } catch (err) {
    console.error('Failed to fetch auth status:', err);
  }
}

// 评论数据与新评论内容
const comments = ref([]);
const newContent = ref('');
const replyingTo = ref(null);
const replyContent = ref('');

// 拉取评论
async function fetchComments() {
  try {
    const res = await fetch(
      `${baseURL}/api/comments/${animeIdValue}`,
      { credentials: 'include' }
    );
    comments.value = await res.json();
  } catch (err) {
    console.error('Failed to fetch comments:', err);
  }
}

// 提交新评论
async function submitComment() {
  const trimmed = newContent.value.trim();
  if (!trimmed) {
    console.warn('Empty comment, skip submit');
    return;
  }
  const payload = { anime_id: animeIdValue, content: trimmed };
  console.log('Submitting comment payload:', payload);
  try {
    const res = await fetch(`${baseURL}/api/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const errorData = await res.json();
      console.error('Submit failed:', errorData);
      return;
    }
    const added = await res.json();
    comments.value.unshift(added);
    newContent.value = '';
  } catch (err) {
    console.error('Failed to submit comment:', err);
  }
}


async function suspendComment(id) {
  const target = comments.value.find(c => c.id === id);
  if (target) {
    target.isSuspended = true;
    try {
      await fetch(`${baseURL}/api/comments/suspend/${id}`, {
        method: 'POST',
        credentials: 'include'
      });
    } catch (err) {
      console.error('Failed to suspend comment:', err);
    }
  }
}

function startReply(id) {
  replyingTo.value = id;
  replyContent.value = '';
}
function cancelReply() {
  replyingTo.value = null;
  replyContent.value = '';
}
async function submitReply(parentId) {
  const text = replyContent.value.trim();
  if (!text) return;
  const payload = { anime_id: animeIdValue, content: text, reply_id: parentId };
  try {
    const res = await fetch(`${baseURL}/api/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    });
    if (!res.ok) return;
    const newComment = await res.json();
    comments.value.unshift(newComment);
    cancelReply();
  } catch (err) {
    console.error(err);
  }
}


onMounted(() => {
  fetchAuthStatus();
  fetchComments();
});
</script>

<style scoped>
.comment-section {
  padding: 1rem;
  background-color:#fafaef;
  border-radius: 8px;
  max-width: 800px;
  margin: 0 auto;
}
.dark .comment-section{
  padding: 1rem;
  background-color:#2a2a2a;
  border-radius: 8px;
  max-width: 800px;
  margin: 0 auto;




}
.section-title {
  font-size: 1.4rem;
  font-weight: bold;
  color:black;
  margin-bottom: 1rem;
  border-bottom: 1px solid #444;
  padding-bottom: 0.5rem;
}

.dark .section-title{
  font-size: 1.4rem;
  font-weight: bold;
  color:#4ef7e6;
  margin-bottom: 1rem;
  border-bottom: 1px solid #444;
  padding-bottom: 0.5rem;


}

.new-comment {
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  color:black;
  
}

textarea {
  width: 95%;
  resize: vertical;
  min-height: 60px;
  background: white;
  border: 1px solid #444;
  color: black;
  border-radius: 5px;
  padding: 0.7rem;
  font-size: 1rem;
  
}

.dark textarea{

  width: 95%;
  resize: vertical;
  min-height: 60px;
  background: #1f2937;
  border: 1px solid #444;
  color: #eee;
  border-radius: 5px;
  padding: 0.7rem;
  font-size: 1rem;



}

.new-comment button {
  align-self: flex-end;
  background: #00bcd4;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.4rem 1.1rem;
  font-size: 0.96rem;
  cursor: pointer;
  transition: background 0.15s;
}

.new-comment button:hover {
  background: #0097a7;
}

.comment-item {
  margin-bottom: 1.2rem;
  padding-bottom: 0.8rem;
  border-bottom: 1px solid #333;
}

.commentpara{
  color:orange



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

.reply-item {
  margin-left: 2rem;
  border-left: 2px solid #444;
  padding-left: 1rem;
}
.reply-box {
  margin-left: 1rem;
  margin-bottom: 0.5rem;
}
.comment-actions {
  margin-bottom: 0.5rem;
}
.reply-btn {
  margin-left: 0.5rem;
  background-color: #4caf50;
  color: #fff;
  border: none;
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.85rem;
}
.reply-btn:hover {
  background-color: #388e3c;
}
.reply-box textarea {
  width: 90%;
  background: #232343;
  border: 1px solid #444;
  color: #eee;
  border-radius: 5px;
  padding: 0.5rem;
}
.reply-box button {
  margin-right: 0.5rem;
  background: #00bcd4;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.3rem 0.8rem;
  cursor: pointer;
}

</style>