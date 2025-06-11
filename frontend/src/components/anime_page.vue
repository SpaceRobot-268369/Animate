<template>
    <div class="background">
        <HomeNav />
        <anime_head />
        <anime_description />
        <Footer />
    </div>
</template>


<style>
.background {
    background-color:f2f2e7;
}

</style>

<script setup>
import { onMounted, inject, ref } from 'vue'
import anime_head from './anime_head.vue'
import anime_description from './anime_description.vue'
import Footer from './footer.vue'
import HomeNav from './HomeNav.vue'
const baseURL = import.meta.env.VITE_API_BASE_URL;

// const currentPath = inject('currentPath')  // this returns object
const show = ref({
  title: 'Anime - Title', 
})

const currentPath = inject('currentPath')


function get_id_from_currentPath(currentPath) {
    const match = currentPath.match(/^\/anime\/id\/(\d+)$/);
    if (match) {
        return match[1]; // This will be '1234' as a string
    }
    return null; // Not matched
}

async function get_anime_data(anime_id) {
    try {
        const res = await fetch(`${baseURL}/api/anime/id/${anime_id}`, {
            method: 'GET',
            credentials: 'include'
        });
        const data = await res.json();
        show.value.title = data.data.Media.title.english;
    } catch (error) {
        console.error('Failed to fetch anime data:', error);
    }
};

onMounted(async () => {
    document.title = "Anime";
    const anime_id = get_id_from_currentPath(currentPath.value);
    await get_anime_data(anime_id);
    document.title = "Anime - " + show.value.title;
})
</script>