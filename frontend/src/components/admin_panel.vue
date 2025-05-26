<template>
  <div class="p-4">
    <h1 class="text-2xl font-bold mb-4">Admin: User Management</h1>
        <table class="w-full table-auto border border-gray-300">
      <thead class="bg-gray-100">
        <tr>
          <th class="p-2 border">Username</th>
          <th class="p-2 border">Email</th>
          <th class="p-2 border">Role</th>
          <th class="p-2 border">Active</th>
          <th class="p-2 border">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.user_id" class="border-t">
            <!-- <td><%= user.user_id %></td>
            <td><%= user.username %></td>
            <td><%= user.email %></td>
            <td><%= user.avatar %></td>
            <td><%= JSON.stringify(user.anime_preference) %></td>
            <td><%= user.password %></td>
            <td><%= user.description %></td>
            <td><%= user.role_id %></td>
            <td><%= user.is_active %></td>
            <td><%= user.suspended_at %></td>
            <td><%= user.suspension_reason %></td> -->
        </tr>
      </tbody>
    </table>
  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue'

onMounted(() => {
  document.title = 'AniMate - Admin Panel'
})
</script>