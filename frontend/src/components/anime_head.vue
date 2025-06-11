<template>
    <div class="media-header-bg">
    <div class="media-header-foreground">
        <div class="media-header-inner">
        <!-- Cover Image -->
        <div class="media-cover">
            <img :src="show.cover_img" alt="cover" loading="lazy"/>
        </div>
        <!-- Main Content -->
        <div class="media-main">
            <h1 class="media-title">{{ show.title }}</h1>
            <h2 class="media-subtitle">{{ show.subtitle }}</h2>
            <div class="media-description" v-html="show.description"></div>
            <!-- <p class="media-description">{{ show.description }}</p> -->
            <!-- <p class="media-source">{{ show.source }}</p> -->
            <div class="media-header-actions">
            <!-- <button class="btn blue">Add to List <span class="arrow">&#9660;</span></button>-->
            <button class="btn heart" @click="addToFavorites">
              <span class="icon-heart">&#10084;</span>
            </button>
            </div>
        </div>
        </div>
        <!-- Tabs -->
        <div class="media-header-tabs">
          <!-- <div class="media-header-tab active"><a>Overview</a></div>
          <div class="media-header-tab"><a>Watch</a></div>
          <div class="media-header-tab"><a>Characters</a></div>
          <div class="media-header-tab"><a>Staff</a></div>
          <div class="media-header-tab"><a>Stats</a></div>
          <div class="media-header-tab"><a>Social</a></div> -->
        </div>
    </div>
    </div>
</template>



<script setup>
import {ref, inject, onMounted, computed} from 'vue'

// fill data into the 'show' object to render the page
const show = ref({
  cover_img: '',
  title: 'Title', 
  subtitle: 'Subtitle',
  description: 'Description',
  // source: ''
})


async function addToFavorites() {
  const anime_id = get_id_from_currentPath(currentPath.value);

  if (!anime_id) return;

  const payload = {
    anime_id: anime_id,
    anime_title: show.value.title,
    anime_image_url: show.value.cover_img,
  };

  try {
    const res = await fetch('http://localhost:3000/api/my/favorites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });

    const result = await res.json();
    if (res.ok) {
      alert('Favorite added successfully!');
    } else {
      alert(`Failed to add favorite: ${result.message}`);
    }
  } catch (error) {
    console.error('Failed to send favorite request:', error);
    alert('Failed to add favorite: Server error');
  }
}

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
      const res = await fetch(`http://localhost:3000/api/anime/id/${anime_id}`, {
          method: 'GET',
          credentials: 'include'
        });
      const data = await res.json();
      show.value.title = data.data.Media.title.english;
      show.value.cover_img = data.data.Media.coverImage.large
      show.value.title = data.data.Media.title.english
      show.value.subtitle = data.data.Media.title.native
      show.value.description = data.data.Media.description
  } catch (error) {
    console.error('Failed to fetch trending anime:', error);
  }
};


// fetch media info by route, which are waited to be done
onMounted(async() => {
  console.log(currentPath.value)
  const anime_id = get_id_from_currentPath(currentPath.value)
  if (anime_id) {
    get_anime_data(anime_id)
  } else {
    console.error("the id is not valid")
  }
})



</script>





<style src="./anime_head.css"></style>