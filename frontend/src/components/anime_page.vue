<template>
    <div class="background">
        <anime_head />
        <anime_description />
        <Footer />
    </div>
</template>


<style>
.background {
    background-color:#252c47;
}

</style>

<script setup>
import anime_head from './anime_head.vue'
import anime_description from './anime_description.vue'
import Footer from './footer.vue'


import { onMounted } from 'vue'

onMounted(async () => {
    document.title = 'AniMate - Shows'
})
</script>