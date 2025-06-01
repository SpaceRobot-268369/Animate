<template>
    <div class="anime-intro-wrap">
        <!-- LEFT SIDEBAR -->
        <div class="anime-intro-sidebar">
            <!-- Meta Info -->
            <div class="anime-meta">
                <div class="meta-badge"><span>Unfinished!! ⭐ #453 Highest Rated All Time</span></div>
                <div class="meta-badge"><span>Unfinished!! ⭐ #12 Highest Rated 2025</span></div>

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
                <!-- <a class="watch-link" 
                    v-for="streaming_platform in metadata[metadata.length - 1].value" 
                    :key="streaming_platform" 
                    :href="streaming_platform.address">{{ streaming_platform.platform }}
                </a> -->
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

const currentPath = inject('currentPath')  // this returns object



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
])

const response_data = ref({})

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
        response_data.value = data
    } catch (error) {
        console.error('Failed to fetch anime data:', error);
    }
};

function fillMetadataFromResponse(response_data) {
  const media = response_data.value.data.Media;

  metadata.value = [
    {
      label: 'Airing',
      value: media.airingSchedule.nodes.length > 0
        ? `Ep ${media.airingSchedule.nodes[0].episode}: ${formatTime(media.airingSchedule.nodes[0].timeUntilAiring)}`
        : 'Finished',
      class: 'blue'
    },
    { label: 'Format', value: media.format || '' },
    { label: 'Episodes', value: media.episodes || '' },
    { label: 'Episode Duration', value: media.duration ? `${media.duration} mins` : '' },
    { label: 'Status', value: media.status || '' },
    {
      label: 'Start Date',
      value: media.startDate ? formatDate(media.startDate) : ''
    },
    {
      label: 'End Date',
      value: media.endDate ? formatDate(media.endDate) : ''
    },
    {
      label: 'Season',
      value: media.season && media.seasonYear
        ? `${capitalize(media.season)} ${media.seasonYear}`
        : ''
    },
    { label: 'Average Score', value: media.averageScore ? `${media.averageScore}%` : '' },
    { label: 'Popularity', value: media.popularity?.toLocaleString() || '' },
    { label: 'Favorites', value: media.favourites?.toLocaleString() || '' },
    {
      label: 'Studios',
      value: media.studios.nodes.map(node => node.name).join(', ')
    },
    {
      label: 'Source',
      value: media.source ? capitalize(media.source.replace(/_/g, ' ')) : ''
    },
    { label: 'Hashtag', value: media.hashtag || 'None' },
    { label: 'Tags', value: media.genres || [] },
    {
      label: 'Streaming',
      value: media.streamingEpisodes?.map(ep => ({
        platform: ep.site,
        address: ep.url
      })) || []
    }
  ];
}

// helper function: format seconds to 'Xd Xh'
function formatTime(seconds) {
  const days = Math.floor(seconds / (60 * 60 * 24));
  const hours = Math.floor((seconds % (60 * 60 * 24)) / (60 * 60));
  return `${days}d ${hours}h`;
}

// helper function: format date
function formatDate(date) {
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  return `${monthNames[date.month - 1]} ${date.day}, ${date.year}`;
}

// helper function: capitalize first letter
function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}




onMounted(async () => {
    const anime_id = get_id_from_currentPath(currentPath.value);
    await get_anime_data(anime_id);
    fillMetadataFromResponse(response_data);
})





</script>



<style src="./anime_description.css"></style>