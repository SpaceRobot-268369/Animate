<template>
  <div class="p-4" v-if="permissionsGranted">
    <h1 class="text-2xl font-bold mb-4">Admin: User Management</h1>

    <h2 v-if ="error"> Cannot fetch users data</h2>
    <table class="users" v-if ="error == false">
      <thead class="table_background">
        <tr>
            <th class="header">Avatar</th>

            <th class="header">User ID</th>
            <th class="header">Username</th>
            <th class="header">Email</th>
            <!-- <th class="header">Avatar</th> -->
            <th class="header">Anime Preference</th>
            <th class="header">Password</th>
            <th class="header">Description</th>
            <th class="header">Role Name</th>
            <th class="header">Suspended At</th>
            <th class="header">Suspension Reason</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.user_id" class="table_rows">
            <td class="table_row"><img src="https://thegoodguys.sirv.com/Content/2021FY/Brands/Apple/13--220921.png" alt="test"></td>
            <td class="table_row">{{ user.user_id }}</td>
            <td class="table_row">{{ user.username }}<button>edit</button></td>
            <td class="table_row">{{ user.email }}<button>edit</button></td>
            <td class="table_row">{{ user.anime_preference }}</td>
            <td class="table_row">{{ user.password }}<button>edit</button></td>
            <td class="table_row">{{ user.description }}<button>edit</button></td>
            <td class="table_row">{{ user.role_name }}</td>
            <td class="table_row">{{ user.suspended_at }}</td>
            <td class="table_row">{{ user.suspension_reason }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue'

const users = ref([])
const error = ref(false)
const permissionsGranted = ref(false)

onMounted(async () => {
    document.title = 'AniMate - Admin Panel'
    permissionsGranted.value = await admin_authentication_check()
    users.value = await fetch_users()
    console.log('Users fetched:', users.value)
})


async function admin_authentication_check() {
    try {
        const response = await fetch('http://localhost:3000/admin/auth', {
            method: 'GET',
            credentials: 'include'
        })
        if (!response.ok) {
            throw new Error('Authentication failed')
        }
        const data = await response.json()
        if (!data.status) {
            console.error('Admin authentication failed:', data)
            window.location.href = '/forbidden'
            return false
        }
        else {
            console.log('Admin authentication successful')
            return true
        }
    } catch (error) {
        console.error('Error during admin authentication check:', error)
        window.location.href = '/forbidden'
        return false
    }
}

async function fetch_users() {
    try {
    const response = await fetch('http://localhost:3000/admin/users', {
        method: 'GET',
        credentials: 'include'
    })
    if (!response.ok) {
        throw new Error('Failed to fetch users')
    }
    const data = await response.json()
    return data
    } catch (error) {
    console.error('Error fetching users:', error)
    error.value = true
    return []
    }
}

</script>

<style src="./admin_panel.css"></style>