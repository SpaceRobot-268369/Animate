<template>
  <div class="main" v-if="permissionsGranted">
    <h1 class="text-2xl font-bold mb-4">Admin: User Management</h1>

    <div class="all_users_container">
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
                <th class="header">Hashed Password</th>
                <th class="header">Description</th>
                <th class="header">Role Name</th>
                <th class="header">Active Status</th>
                <th class="header">Suspend/Unsuspend Operation</th>
                <th class="header">Suspended At</th>
                <th class="header">Suspension Reason</th>
                <th class="header">Sign-up Time</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="user in users" :key="user.user_id" class="table_rows">
                <td class="table_row"><img src="https://thegoodguys.sirv.com/Content/2021FY/Brands/Apple/13--220921.png" alt="test"></td>
                <td class="table_row">{{ user.user_id }}</td>
                <td class="table_row">{{ user.username }}<button @click="reset_user_username(user.user_id)">reset</button></td>
                <td class="table_row">{{ user.email }}</td>
                <td class="table_row">{{ user.anime_preference }}</td>
                <td class="table_row">{{ user.password }}<button>edit</button></td>
                <td class="table_row">{{ user.password_hashed }}</td>
                <td class="table_row"><div class="container"><div class="box">{{ user.description }}</div><div class="box"><button @click="reset_user_description(user.user_id)">reset</button></div></div></td>
                <td class="table_row">
                <select :value="user.role_id" @change="changeUserRole(user.user_id, parseInt($event.target.value))">
                    <option
                    v-for="role in roles"
                    :key="role.role_id"
                    :value="role.role_id"
                    :selected="role.role_id === user.role_id"
                    :disabled="role.role_id === 7"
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
                <td class="table_row">{{ user.signup_time }}</td>
            </tr>
        </tbody>
        </table>
    </div>

    <br>

    <div class="search-container">
        <h2>2. Search for users by their username or email (case-insensitive)</h2>
        <input type="text" v-model="search_keyword" placeholder="Search users by input their username or email here"/>
        <button @click="search_users" class="submission_button">Search</button>
        <table class="users" v-if ="error == false">
            <thead class="table_background">
                <tr>
                    <th class="header">Avatar</th>
                    <th class="header">User ID</th>
                    <th class="header">Username</th>
                    <th class="header">Email</th>
                    <th class="header">Anime Preference</th>
                    <th class="header">Password</th>
                    <th class="header">Hashed Password</th>
                    <th class="header">Description</th>
                    <th class="header">Role Name</th>
                    <th class="header">Active Status</th>
                    <th class="header">Suspend/Unsuspend Operation</th>
                    <th class="header">Suspended At</th>
                    <th class="header">Suspension Reason</th>
                    <th class="header">Sign-up Time</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="user in searched_users" :key="user.user_id" class="table_rows">
                    <td class="table_row"><img src="https://thegoodguys.sirv.com/Content/2021FY/Brands/Apple/13--220921.png" alt="test"></td>
                    <td class="table_row">{{ user.user_id }}</td>
                    <td class="table_row">{{ user.username }}<button @click="reset_user_username(user.user_id)">reset</button></td>
                    <td class="table_row">{{ user.email }}</td>
                    <td class="table_row">{{ user.anime_preference }}</td>
                    <td class="table_row">{{ user.password }}<button>edit</button></td>
                    <td class="table_row">{{ user.password_hashed }}</td>
                    <td class="table_row"><div class="container"><div class="box">{{ user.description }}</div><div class="box"><button @click="reset_user_description(user.user_id)">reset</button></div></div></td>
                    <td class="table_row">
                    <select :value="user.role_id" @change="changeUserRole(user.user_id, parseInt($event.target.value))">
                        <option
                        v-for="role in roles"
                        :key="role.role_id"
                        :value="role.role_id"
                        :selected="role.role_id === user.role_id"
                        :disabled="role.role_id === 7"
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
                    <td class="table_row">{{ user.signup_time }}</td>

                </tr>
            </tbody>
        </table>
    </div>

    <div class="add_user_container">
        <h2>3. Add a new user</h2>
        <p>New user's default role will be set as user</p>
        <p>New user's default password will be set as - test123</p>
        <p>New username will be automatically generated</p>
        <p>⚠️ Note: New user's email needs to be unique, the same email cannot register muiltiple accounts ⚠️</p>
        <!-- <input type="text" v-model="new_username" placeholder="New user name"/> -->
        <!-- <input type="text" v-model="new_user_passowrd" placeholder="New user password"> -->
        <h3>Add it here</h3>
        <input type="text" v-model="new_user_email" placeholder="Input new user email here">
        <button class="submission_button" @click="add_new_user(new_user_email)">Add</button>
        <br>
        <h3>Operation Record</h3>
        <p>{{ add_user_response}}</p>
    </div>

  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue'

const users = ref([])
const error = ref(false)
const permissionsGranted = ref(false)
const searched_users = ref([])
const add_user_response = ref('Empty record')
// const search_button_triggered = ref(false)

const roles = [{ role_id: 1, role_name: 'User' },
    { role_id: 2, role_name: 'Moderator' },
    { role_id: 3, role_name: 'Admin' },
    { role_id: 7, role_name: 'Owner', disabled: true }
]


var search_keyword = ''
var new_user_email = ''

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
    const response = await fetch(`http://139.84.201.140:3000/admin/users/change_role`, {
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
    searched_users.value = await fetch_users()
    console.error('Role update failed:', error);
    alert('Failed to update user role');
    }
}

async function admin_authentication_check() {
    try {
        const response = await fetch('http://139.84.201.140:3000/admin/auth', {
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
    // search_button_triggered.value = true;
    try {
        console.log('Searching for users with keyword:', search_keyword)

        const response = await fetch('http://139.84.201.140:3000/admin/users/search', {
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
    const response = await fetch('http://139.84.201.140:3000/admin/users', {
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
        const response = await fetch(`http://139.84.201.140:3000/admin/users/suspend/${user_id}`, {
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
        searched_users.value = await fetch_users()
        
    } catch (error) {
        console.error('Error suspending user:', error)
    }
}

async function unsuspend_user(user_id) {
    try {
        const response = await fetch(`http://139.84.201.140:3000/admin/users/unsuspend/${user_id}`, {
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
        searched_users.value = await fetch_users()
    } catch (error) {
        console.error('Error unsuspending user:', error)
    }
}

async function reset_user_description(target_user_id) {
    console.log(target_user_id)
    try{
        const response = await fetch('http://139.84.201.140:3000/admin/users/description_reset', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ target_user_id: target_user_id })
        })

        if (!response.ok) {
            alert('Failed to reset user description')
            throw new Error('Failed to reset user description')
        }
        const data = await response.json()
        console.log('reset user description:', data)
        users.value = await fetch_users()
        searched_users.value = await fetch_users()

    } catch (error) {
        console.error('Error reset user description:', error)
    }
}

async function reset_user_username(target_user_id) {
    console.log(target_user_id)
    try{
        const response = await fetch('http://139.84.201.140:3000/admin/users/username_reset', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ target_user_id: target_user_id })
        })

        if (!response.ok) {
            alert('Failed to reset username')
            throw new Error('Failed to reset username')
        }
        const data = await response.json()
        console.log('reset username:', data)
        users.value = await fetch_users()
        searched_users.value = await fetch_users()

    } catch (error) {
        console.error('Error reset user description:', error)
    }
}

async function add_new_user(new_user_email){
console.log(new_user_email)
    try{
        const response = await fetch('http://139.84.201.140:3000/admin/add_new_user', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ new_user_email: new_user_email })
        })

        if (!response.ok) {
            alert('Failed to add a new user')
            throw new Error('Failed to add a new user')
        }
        const data = await response.json()
        // console.log('reset username:', data)
        users.value = await fetch_users()
        // searched_users.value = await fetch_users()
        add_user_response.value = data

    } catch (error) {
        console.error('Error reset user description:', error)
    }
}



</script>

<style src="./admin_panel.css"></style>