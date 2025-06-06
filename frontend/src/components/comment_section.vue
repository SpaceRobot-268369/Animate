<template>
  <div class="comment-section">
    <h2 class="section-title">Comments</h2>

    <div 
      v-for="comment in comments" 
      :key="comment.comment_id"
      class="comment-item"
    >
      <p>
        <strong>{{ comment.username }}:</strong>
        <span 
          :class="{ suspended: comment.isSuspended }"
        >
          {{ comment.isSuspended ? '[Suspended]' : comment.content }}
        </span>
      </p>
      <div class="reply" v-for="reply in getReplies(comment.comment_id)" :key="reply.comment_id">
        ↳ <strong>{{ reply.username }}</strong>: {{ reply.comment_text }}
      </div>
       <div class="reply-box">
        <input
          v-model="replyInputs[comment.comment_id]"
          type="text"
          placeholder="Write a reply..."
        />
        <button @click="submitReply(comment.comment_id)">Reply</button>
      </div>




      <button 
        v-if="isAdmin && !comment.isSuspended" 
        class="suspend-btn" 
        @click="suspendComment(comment.id)"
      >
        Suspend
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref ,computed} from 'vue'

// 模擬目前登入狀態（實務中應由 props / store / cookie 傳入）
const isAdmin = true

// 模擬評論資料（實務中應由 props 或 fetch API 獲得）
const comments = ref([
  {
    comment_id: '1',
    user_id: 'u1',
    username: 'Alice',
    note_id: 'n1',
    parent_id: null,
    comment_text: 'Amazing animation and story!',
    isSuspended: false,
  },
  {
    comment_id: '2',
    user_id: 'u2',
    username: 'Bob',
    note_id: 'n1',
    parent_id: null,
    comment_text: 'Not my type, too slow.',
    isSuspended: false,
  },
  {
    comment_id: '3',
    user_id: 'u3',
    username: 'Charlie',
    note_id: 'n1',
    parent_id: '1',
    comment_text: 'Agree!',
    isSuspended: false,
  },
  {
    comment_id: '4',
    user_id: 'u4',
    username: 'Dave',
    note_id: 'n1',
    parent_id: '1',
    comment_text: 'Episode 5 was the best!',
    isSuspended: false,
  }
]);

const replyInputs = ref({});
const rootComments = computed(() =>
  comments.value.filter(c => c.parent_id === null)
);

const getReplies = (parentId) => {
  return comments.value.filter(c => c.parent_id === parentId);
};

function submitReply(parentId) {
  const content = replyInputs.value[parentId]?.trim();
  if (!content) return;

  const newReply = {
    comment_id: Date.now().toString(), // 模擬唯一 ID
    user_id: 'admin', // 可改為實際登入者
    username: 'Admin',
    note_id: 'n1',
    parent_id: parentId,
    comment_text: content,
    isSuspended: false,
  };

  comments.value.push(newReply);
  replyInputs.value[parentId] = '';
}


// Suspend 處理（應改為後端串接）
function suspendComment(id) {
  const target = comments.value.find(c => c.id === id)
  if (target) {
    target.isSuspended = true
    // TODO: 發送 API 更新資料庫中的 suspend 狀態
  }
}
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