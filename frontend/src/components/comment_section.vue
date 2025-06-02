<template>
  <div class="comment-section">
    <h2 class="section-title">Comments</h2>

    <div 
      v-for="comment in comments" 
      :key="comment.id" 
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
import { ref } from 'vue'

// 模擬目前登入狀態（實務中應由 props / store / cookie 傳入）
const isAdmin = true

// 模擬評論資料（實務中應由 props 或 fetch API 獲得）
const comments = ref([
  { id: 1, username: 'Alice', content: 'Amazing animation and story!', isSuspended: false },
  { id: 2, username: 'Bob', content: 'Not my type, too slow.', isSuspended: false },
  { id: 3, username: 'Charlie', content: 'Voice acting is top-tier.', isSuspended: false }
])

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