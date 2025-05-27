<template>
  <div class="p-4" v-if="permissionsGranted">
    <h1 class="text-2xl font-bold mb-4">Admin: User Management</h1>

    <h2 v-if ="error"> Cannot fetch users data, due to the database error</h2>
    <h2 v-else>1. List all users</h2>
    <table class="users" v-if ="error == false">
      <thead class="table_background">
        <tr>
            <th class="header">Avatar</th>

            <th class="header">User ID</th>
            <th class="header">Username</th>
            <th class="header">Email</th>
            <th class="header">Anime Preference</th>
            <th class="header">Password</th>
            <th class="header">Description</th>
            <th class="header">Role Name</th>
            <th class="header">Active Status</th>
            <th class="header">Suspend/Unsuspend Operation</th>
            <th class="header">Suspended At</th>
            <th class="header">Suspension Reason</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.user_id" class="table_rows">
            <td class="table_row"><img src="https://thegoodguys.sirv.com/Content/2021FY/Brands/Apple/13--220921.png" alt="test"></td>
            <td class="table_row">{{ user.user_id }}</td>
            <td class="table_row">{{ user.username }}<span class="edit-wrapper"><button>edit</button></span></td>
            <td class="table_row">{{ user.email }}<button>edit</button></td>
            <td class="table_row">{{ user.anime_preference }}</td>
            <td class="table_row">{{ user.password }}<button>edit</button></td>
            <td class="table_row"><div class="container"><div class="box">{{ user.description }}</div><div class="box"><button>edit</button></div></div></td>


            <!-- <td class="table_row">
                <select :value="user.role_id" @change="changeUserRole(user.user_id, user.role_id)">
                    <option value="1">User</option>
                    <option value="2">Moderator</option>
                    <option value="3">Admin</option>
                    <option value="7" disabled>Owner</option>
                </select>
            </td> -->


            <td class="table_row">
            <select :value="user.role_id" @change="changeUserRole(user.user_id, parseInt($event.target.value))">
                <option
                v-for="role in roles"
                :key="role.role_id"
                :value="role.role_id"
                :selected="role.role_id === user.role_id"
                >
                {{ role.role_name }}
                </option>
            </select>
            </td>        
            
            <td class="table_row" v-if="user.is_active === 1">True</td>
            <td class="table_row" v-else>False</td>

            <td class="table_row"><button @click="suspend_or_unsuspend_user(user.user_id, user.is_active)">Suspend/Unsuspend</button></td>
            <td class="table_row">{{ user.suspended_at }}</td>
            <td class="table_row">{{ user.suspension_reason }}</td>
        </tr>
      </tbody>
    </table>
    <br>

    <div class="search-container">
        <h2>2. Search for users by their username or email</h2>
        <input type="text" v-model="search_keyword" placeholder="Search users by input their username or email here"/>
        <button @click="search_users">Search</button>
    <table class="users" v-if ="error == false">
        <thead class="table_background">
            <tr>
                <th class="header">Avatar</th>
                <th class="header">User ID</th>
                <th class="header">Username</th>
                <th class="header">Email</th>
                <th class="header">Anime Preference</th>
                <th class="header">Password</th>
                <th class="header">Description</th>
                <th class="header">Role Name</th>
                <th class="header">Suspended At</th>
                <th class="header">Suspension Reason</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="user in searched_users" :key="user.user_id" class="table_rows">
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

  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue'

const users = ref([])
const error = ref(false)
const permissionsGranted = ref(false)
const searched_users = ref([])
// const roles = ref([
//     { id: 1, name: 'User' },
//     { id: 2, name: 'Moderator' },
//     { id: 3, name: 'Admin' },
//     { id: 7, name: 'Owner', disabled: true }
// ])

const roles = [{ role_id: 1, role_name: 'User' },
    { role_id: 2, role_name: 'Moderator' },
    { role_id: 3, role_name: 'Admin' },
    { role_id: 7, role_name: 'Owner', disabled: true }
]



var search_keyword = ''

onMounted(async () => {
    document.title = 'AniMate - Admin Panel'
    permissionsGranted.value = await admin_authentication_check()
    users.value = await fetch_users()
    console.log('Users fetched:', users.value)
})


async function changeUserRole(user_id, new_role_id) {
    console.log(`Changing role for user ${user_id} to ${new_role_id}`);

    const confirmed = confirm("Are you sure you want to change this user's role?");
    if (!confirmed) {
        users.value = await fetch_users(); // Refresh users list if action is cancelled
        return
    };

    try {
    const response = await fetch(`http://localhost:3000/admin/users/change_role`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ target_user_id: user_id, role_id: new_role_id })
    });

    if (!response.ok) throw new Error('Failed to change role');
    console.log(`User ${user_id} role updated to ${new_role_id}`);
    users.value = await fetch_users(); // Refresh users list after role change
    } catch (error) {
    users.value = await fetch_users()
    console.error('Role update failed:', error);
    alert('Failed to update user role');
    }
}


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

async function search_users() {
    try {
        console.log('Searching for users with keyword:', search_keyword)

        const response = await fetch('http://localhost:3000/admin/users/search', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ keyword: search_keyword })
        })
        if (!response.ok) {
            throw new Error('Failed to search users')
        }
        const data = await response.json()
        searched_users.value = data
        console.log('Search results:', searched_users.value)
        return data
    } catch (error) {
        console.error('Error searching users:', error)
        error.value = true
        searched_users.value = []
        return []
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

async function suspend_or_unsuspend_user(user_id, is_active) {
    try {
        if (is_active === 1) {
            await suspend_user(user_id)
        } else {
            await unsuspend_user(user_id)
        }
    } catch (error) {
        console.error('Error toggling user suspension:', error)
    }
}


async function suspend_user(user_id) {
    try {
        const response = await fetch(`http://localhost:3000/admin/users/suspend/${user_id}`, {
            method: 'POST',
            credentials: 'include'
        })
        if (!response.ok) {
            alert('Failed to suspend user')
            throw new Error('Failed to suspend user')
        }
        const data = await response.json()
        console.log('User suspended:', data)
        users.value = await fetch_users()
    } catch (error) {
        console.error('Error suspending user:', error)
    }
}

async function unsuspend_user(user_id) {
    try {
        const response = await fetch(`http://localhost:3000/admin/users/unsuspend/${user_id}`, {
            method: 'POST',
            credentials: 'include'
        })
        if (!response.ok) {
            alert('Failed to unsuspend user')
            throw new Error('Failed to unsuspend user')
        }
        const data = await response.json()
        console.log('User unsuspended:', data)
        users.value = await fetch_users()
    } catch (error) {
        console.error('Error unsuspending user:', error)
    }
}


</script>

<style src="./admin_panel.css"></style>