<template>
    <div class="anime-intro-wrap">
        <!-- LEFT SIDEBAR -->
        <div class="anime-intro-sidebar">
            <!-- Meta Info -->
            <div class="anime-meta">
                <div class="meta-badge"><span>⭐ #453 Highest Rated All Time</span></div>
                <div class="meta-badge"><span>⭐ #12 Highest Rated 2025</span></div>

                <p>Metadata</p>
                <div v-for="item in metadata" :key="item.label" class="meta-section">
                    <div v-if="item.label !=='Tags' && item.label !=='Streaming'" class="meta-label">{{ item.label }}</div>
                    <div v-if="item.label !=='Tags' && item.label !=='Streaming'" class="meta-value">{{ item.value }}</div>
                </div>

            </div>

            
            <!-- Tags -->
            <!-- <br> -->
            <span>Tags</span>
            <div class="anime-tags">
                <span class="tag" v-for="tag in metadata[metadata.length - 2].value" :key="tag">{{ tag }}</span>
            </div>

            <!-- External Links -->
            <br>
            <p>Streaming</p>
            <div class="anime-links">
                <a class="watch-link" 
                    v-for="streaming_platform in metadata[metadata.length - 1].value" 
                    :key="streaming_platform" 
                    :href="streaming_platform.address">{{ streaming_platform.platform }}
                </a>
            </div>
            </div>

        <!-- RIGHT MAIN CONTENT -->
        <div class="anime-intro-main">
        <!-- Relations -->
        <div class="block relations-block">
            <div class="relations-title">Relations</div>
            <div class="relations-items">
            <div class="relation-item">
                <img class="relation-img" src="https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx135083-t7n5Q6gG9XEt.jpg" alt="WB Manga" />
                <div>
                <div class="relation-type">Source</div>
                <div class="relation-title">WIND BREAKER</div>
                <div class="relation-format">Manga · Releasing</div>
                </div>
            </div>
            <div class="relation-item">
                <img class="relation-img" src="https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx163270-91h7yOaM3KX1.jpg" alt="WB Prequel" />
                <div>
                <div class="relation-type green">Prequel</div>
                <div class="relation-title">WIND BREAKER</div>
                <div class="relation-format">TV · Finished</div>
                </div>
            </div>
            </div>
        </div>
        <!-- Characters -->
        <div class="block characters-block">
            <div class="section-title">Characters</div>
            <div class="character-list">
            <div class="character-row" v-for="char in characters" :key="char.name">
                <img class="character-img" :src="char.img" :alt="char.name" />
                <div class="character-info">
                <div class="character-name">{{ char.name }}</div>
                <div class="character-role">{{ char.role }}</div>
                </div>
                <div class="va-info">
                <img class="va-img" :src="char.vaImg" :alt="char.va" />
                <div class="va-name">{{ char.va }}</div>
                <div class="va-lang">Japanese</div>
                </div>
            </div>
            </div>
        </div>
        <!-- Staff -->
        <div class="block staff-block">
            <div class="section-title">Staff</div>
            <div class="staff-list">
            <div class="staff-row" v-for="staff in staffList" :key="staff.name">
                <img v-if="staff.img" class="staff-img" :src="staff.img" :alt="staff.name" />
                <div class="staff-info">
                <div class="staff-name">{{ staff.name }}</div>
                <div class="staff-role">{{ staff.role }}</div>
                </div>
            </div>
            </div>
        </div>
        <!-- ...more blocks like Status Distribution, Recommendations, etc. -->
        </div>
    </div>
</template>




<script setup>
// import { meta } from 'eslint-plugin-vue';

import {ref, onMounted, inject} from 'vue'



// modify metadata here, the page will be automatically re-rendered.
const metadata = ref([
  { label: 'Airing', value: 'Ep 10: 6d 14m', class: 'blue' },
  { label: 'Format', value: 'TV' },
  { label: 'Episodes', value: '12' },
  { label: 'Episode Duration', value: '24 mins' },
  { label: 'Status', value: 'Releasing' },
  { label: 'Start Date', value: 'Apr 4, 2025' },
  { label: 'End Date', value: 'Jun 20, 2025' },
  { label: 'Season', value: 'Spring 2025' },
  { label: 'Average Score', value: '77%' },
  { label: 'Popularity', value: '59,618' },
  { label: 'Favorites', value: '1,298' },
  { label: 'Studios', value: 'CloverWorks' },
  { label: 'Source', value: 'Manga' },
  { label: 'Hashtag', value: '#ウィンブレ' },
  { label: 'Tags', value: ['Action', 'Comedy', 'Drama', 'Delinquents', 'Shounen','Found Family', 'Primarily Male Cast']},
  { label: 'Streaming', value: [
        {platform: 'bilibili', address: 'http://www.bilibili.com'}, 
        {platform: 'YouTube', address: 'https://www.youtube.com'}
  ] }
])


onMounted(async () => {
    metadata.value.airing = 'Ep 10: 6d 14m'
})




const characters = [
  {
    name: "Haruka Sakura",
    role: "Main",
    img: "https://s4.anilist.co/file/anilistcdn/character/large/b230204-XIorC4VQKsFQ.png",
    va: "Yuuma Uchida",
    vaImg: "https://s4.anilist.co/file/anilistcdn/staff/large/n119617-ei7rXytL1b1D.jpg"
  },
  {
    name: "Ren Kaji",
    role: "Supporting",
    img: "https://s4.anilist.co/file/anilistcdn/character/large/b332260-5jz9wMoI2zZy.jpg",
    va: "Nobuhiko Okamoto",
    vaImg: "https://s4.anilist.co/file/anilistcdn/staff/large/n95270-zQjvDoNCSfN6.png"
  },
  // ...add more characters as needed
];

const staffList = [
  {
    name: "Satoru Nii",
    role: "Original Creator",
    img: "https://s4.anilist.co/file/anilistcdn/staff/large/n230203-7RJAw3LUMMRC.png"
  },
  {
    name: "Toshifumi Akai",
    role: "Director",
    img: "https://s4.anilist.co/file/anilistcdn/staff/large/n110949-WzxN9nGgE5bD.jpg"
  },
  // ...add more staff as needed
];
</script>



<style src="./anime_description.css"></style>