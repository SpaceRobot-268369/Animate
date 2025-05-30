<template>
    <div class="media-header-bg">
    <div class="media-header-foreground">
        <div class="media-header-inner">
        <!-- Cover Image -->
        <div class="media-cover">
            <img :src="show.cover_img" alt="cover" />
        </div>
        <!-- Main Content -->
        <div class="media-main">
            <h1 class="media-title">{{ show.title }}</h1>
            <h2 class="media-subtitle">{{ show.subtitle }}</h2>
            <p class="media-description">{{ show.description }}</p>
            <p class="media-source">{{ show.source }}</p>
            <div class="media-header-actions">
            <button class="btn blue">Add to List <span class="arrow">&#9660;</span></button>
            <button class="btn heart"><span class="icon-heart">&#10084;</span></button>
            </div>
        </div>
        </div>
        <!-- Tabs -->
        <div class="media-header-tabs">
        <div class="media-header-tab active"><a>Overview</a></div>
        <div class="media-header-tab"><a>Watch</a></div>
        <div class="media-header-tab"><a>Characters</a></div>
        <div class="media-header-tab"><a>Staff</a></div>
        <div class="media-header-tab"><a>Stats</a></div>
        <div class="media-header-tab"><a>Social</a></div>
        </div>
    </div>
    </div>
</template>



<script setup>
import {ref, onMounted} from 'vue'


// fill data into the 'show' object to render the page
const show = ref({
  cover_img: '',
  title: '', 
  subtitle: '',
  description: 'replace description here',
  source: ''
})


// fetch media info by route, which are waited to be done
onMounted(async() => {
  show.value.title = 'WIND BREAKER Season 2'
  show.value.subtitle = `The second season of WIND BREAKER`
  show.value.description = `Welcome back to Furin High School, 
  an institution infamous for its population of brawny brutes who solve every conflict with a show of strength. 
  Some of the students even formed a group, Bofurin, which protects the town. Haruka Sakura, 
  a first-year student who moved in from out of town, is only interested in one thing: fighting his way to the top!`
  show.value.source = 'test test'
  show.value.cover_img = 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx178680-nIAhCizY46ZU.jpg'
})



</script>





<style src="./anime_head.css"></style>