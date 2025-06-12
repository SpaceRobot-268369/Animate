<template>
  <div class="home-container">
    <header class="home-header">
      <h1 class="welmsg">Welcome to AniMate!</h1>

      <!-- <p>session_content: {{ session_content }}</p>-->
      <p v-if="isGuest" class="is-guest">You are browsing as a guest</p>
      <p v-else>Hello, {{ username }} 👋</p>


    </header>
    <section class="challenge-banner" v-if="!isGuest">
      <div class="challenge-info">
        <h3>Favorites Challenge</h3>
        <p>Collect 10 anime to earn the Collector badge</p>
      </div>
      <div class="challenge-progress">
        <div class="progress-bar">
          <div
            class="fill"
            :style="{
              width: progressPercentage + '%',
              background: progressColor,
              backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 10px, transparent 10px, transparent 20px)'
            }"
          ></div>
        </div>
        <div class="progress-number" :style="{ color: progressColor }">
          {{ progressPercentage }}% &nbsp; {{ favoriteCount }} / 10
        </div>
      </div>
      <button v-if="favoriteCount >= 10" @click="claimBadge">🎉 Claim Badge</button>
    </section>
    <section class="challenge-banner comments-challenge" v-if="!isGuest">
      <div class="challenge-info">
        <h3>Comments Challenge</h3>
        <p>Write 10 comments to earn the Commentator badge</p>
      </div>
      <div class="challenge-progress">
        <div class="progress-bar">
          <div
            class="fill"
            :style="{
              width: commentProgressPercentage + '%',
              background: commentProgressColor,
              backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 10px, transparent 10px, transparent 20px)'
            }"
          ></div>
        </div>
        <div class="progress-number" :style="{ color: commentProgressColor }">
          {{ commentProgressPercentage }}% &nbsp; {{ commentCount }} / 10
        </div>
      </div>
      <button v-if="commentCount >= 10" @click="alert('Awesome! You’ve reached 10 comments!')">
        🎉 Claim Commentator Badge
      </button>
    </section>
    <leaderboard />
    <searching_bar v-model:sharedData="sharedData" />
    <!-- <searching_results :sharedData="sharedData" /> -->
    

    <main class="home-main">

      <!-- trending section -->
      <div class="trending-section">
        <div class="section-header">
          <h2>Trending Now</h2>
          <!-- <a class="view-all" href="#">View All</a>-->
        </div>
        <div class="anime-list">
          <div v-for="anime in trending_anime" :key="anime.id" class="anime-card">
            <a :href="`/anime/id/${anime.id}`" :id="anime.id">
              <img :src="anime.coverImage.large" :alt="anime.title.romaji" class="anime-cover" />
              <div class="anime-title">
                <span class="title-inner">{{ anime.title.romaji }}</span>
              </div>
          </a>
          
          </div>
        </div>
      </div>

      <!-- popular this season section -->
      <div class="popular-section">
        <div class="section-header">
          <h2>Popular This Season</h2>
          <!--<a class="view-all" href="#">View All</a>-->
        </div>
        <div class="anime-list">
          <div v-for="anime in season_popular" :key="anime.id" class="anime-card">
            <a :href="`/anime/id/${anime.id}`" :id="anime.id">
              <img :src="anime.coverImage.large" :alt="anime.title.romaji" class="anime-cover" />
              <div class="anime-title">
                <span class="title-inner">{{ anime.title.romaji }}</span>
              </div>
            </a>
          </div>
        </div>
      </div>


      <!-- upcoming section -->
      <div class="upcoming-section">
        <div class="section-header">
          <h2>Upcoming Next Season</h2>
          <!-- <a class="view-all" href="#">View All</a>-->
        </div>
        <div class="anime-list">
          <div v-for="anime in upcoming_anime" :key="anime.id" class="anime-card">
            <a :href="`/anime/id/${anime.id}`" :id="anime.id">
              <img :src="anime.coverImage.large" :alt="anime.title.romaji" class="anime-cover" />
              <div class="anime-title">
                <span class="title-inner">{{ anime.title.romaji }}</span>
              </div>
            </a>
          </div>
        </div>
      </div>


      <!-- all time popular section -->
      <div class="alltime-popular-section">
        <div class="section-header">
          <h2>All-Time Popular</h2>
          <!-- <a class="view-all" href="#">View All</a>-->
        </div>
        <div class="anime-list">
          <div v-for="anime in all_time_popular_anime" :key="anime.id" class="anime-card">
            <a :href="`/anime/id/${anime.id}`" :id="anime.id">
              <img :src="anime.coverImage.large" :alt="anime.title.romaji" class="anime-cover" />
              <div class="anime-title">
                <span class="title-inner">{{ anime.title.romaji }}</span>
              </div>
            </a>
          </div>
        </div>
      </div>


      <!-- top 10 -->
      <div class="top-100-anime-list">
        <div class="section-header">
          <h2>Top 10</h2>
           <!-- <a class="view-all" href="#">View All</a>-->
        </div>
        <div v-for="(anime, index) in top_100_anime" :key="anime.id" class="top-100-anime-item">
          <a :href="`/anime/id/${anime.id}`" :id="anime.id" class="top-100-anime-link">
          <div class="top-100-anime-rank">#{{ index + 1 }}</div>
          <img :src="anime.coverImage.large" alt="cover" class="top-100-anime-cover" />
          <div class="top-100-anime-info">
            <h2 class="top-100-anime-title">{{ anime.title.romaji }}</h2>
            <div class="top-100-anime-genres">
              <span v-for="genre in anime.genres" :key="genre" class="top-100-genre">{{ genre }}</span>
            </div>
            <div class="top-100-anime-meta">
              <span class="top-100-score">😊 {{ anime.averageScore }}%</span>
              <span class="top-100-separator">|</span>
              <span>{{ anime.format }}</span>
              <span class="top-100-separator">|</span>
              <span>{{ anime.episodes }} episodes</span>
              <span class="top-100-separator">|</span>
              <span>{{ anime.startDate.year }} {{ monthName(anime.startDate.month) }}</span>
              <span class="top-100-separator">|</span>
              <span>{{ anime.status.toLowerCase() }}</span>
            </div>
          </div>
          </a>
        </div>
      </div>

    </main>
  </div>
</template>


<script setup>
import { ref, onMounted, reactive, computed } from 'vue';
import searching_bar from './searching_bar.vue';
import leaderboard from './leaderboard.vue';
const baseURL = import.meta.env.VITE_API_BASE_URL;

const favoriteCount = ref(0);
const progressPercentage = computed(() => Math.round((favoriteCount.value / 10) * 100));
const progressColor = computed(() => {
  // Map percentage to hue (0–100 → 0°–120° on HSL)
  const hue = Math.min(progressPercentage.value * 1.2, 120);
  return `hsl(${hue}, 70%, 50%)`;
});
// Comments challenge state
const commentCount = ref(0);
const commentProgressPercentage = computed(() => Math.round((commentCount.value / 10) * 100));
const commentProgressColor = computed(() => {
  const hue = Math.min(commentProgressPercentage.value * 1.2, 120);
  return `hsl(${hue}, 70%, 50%)`;
});
function claimBadge() {
  alert('Congratulations! You’ve earned the Collector badge!');
}


// import searching_results from './searching_results.vue';

const isGuest = ref(false)// if guest
const avatar = ref('');       
const username = ref('guest') // for testing
const session_content = ref([])
const trending_anime = ref([]);
const season_popular = ref([])
const upcoming_anime = ref([])
const all_time_popular_anime = ref([])
const top_100_anime = ref([])

const sharedData = reactive({
  search: '',
  selectedGenres: [],
  selectedYear: '',
  selectedSeason: '',
  selectedFormat: ''
})

function monthName(month) {
  const months = [
    '', 'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months[month] || '';
}

function extractNameFromEmail(email) {
  if (!email || typeof email !== 'string') return 'guest';
  return email.split('@')[0];
}


async function fetchTrendingAnime() {
  try {
    fetch(`${baseURL}/api/trending`, {
      method: 'GET',
      credentials: 'include' // important to send session cookie
    })
      .then(res => res.json())
      .then(data => {
        trending_anime.value = data
      })
      .catch(err => {
        console.error('Failed to load tending data from backend server', err)
      })
  } catch (error) {
    console.error('Failed to fetch trending anime:', error);
  }
};

async function fetchPopularThisSeason() {
  try {
    fetch(`${baseURL}/api/season_popular`, {
      method: 'GET',
      credentials: 'include' // important to send session cookie
    })
      .then(res => res.json())
      .then(data => {
        season_popular.value = data
      })
      .catch(err => {
        console.error('Failed to load tending data from backend server', err)
      })
  } catch (error) {
    console.error('Failed to fetch trending anime:', error);
  }
};

async function fetchUpcomingSeason() {
  try {
    fetch(`${baseURL}/api/upcoming-season`, {
      method: 'GET',
      credentials: 'include' // important to send session cookie
    })
      .then(res => res.json())
      .then(data => {
        upcoming_anime.value = data
      })
      .catch(err => {
        console.error('Failed to load tending data from backend server', err)
      })
  } catch (error) {
    console.error('Failed to fetch trending anime:', error);
  }
};

async function fetchAllTimePopular() {
  try {
    fetch(`${baseURL}/api/popular-alltime`, {
      method: 'GET',
      credentials: 'include' // important to send session cookie
    })
      .then(res => res.json())
      .then(data => {
        all_time_popular_anime.value = data
      })
      .catch(err => {
        console.error('Failed to load tending data from backend server', err)
      })
  } catch (error) {
    console.error('Failed to fetch trending anime:', error);
  }
};

async function fetchTop100() {
  try {
    fetch(`${baseURL}/api/top-100`, {
      method: 'GET',
      credentials: 'include' // important to send session cookie
    })
      .then(res => res.json())
      .then(data => {
        top_100_anime.value = data
        // console.log(top_100_anime.value)
      })
      .catch(err => {
        console.error('Failed to load tending data from backend server', err)
      })
  } catch (error) {
    console.error('Failed to fetch trending anime:', error);
  }
};







onMounted(() => {
  get_session() //used for testing
  fetchTrendingAnime()
  fetchPopularThisSeason()
  fetchUpcomingSeason()
  fetchAllTimePopular()
  fetchTop100()

  fetch(`${baseURL}/api/auth/status`, {
    method: 'GET',
    credentials: 'include' // important to send session cookie
  })
    .then(res => res.json())
    .then(data => {
      if (data.loggedIn) {
        isGuest.value = false;
        // if login with third party auth
        if (data.user.email && !data.user.username){
          username.value = extractNameFromEmail(data.user.email);
        }else{
          username.value = data.user.username;
          avatar.value = data.user.avatar;
        }
        avatar.value = data.user.avatar; 
        console.log('✅ Logged in as:', username.value);
      } else {
        isGuest.value = true;
        console.log('⚠️ Not logged in');
      }
    })
    .catch(err => {
      console.error('❌ Failed to fetch login status:', err);
    });

  // Fetch favorites count for challenge
  fetch(`${baseURL}/api/my`, { credentials: 'include' })
    .then(res => res.json())
    .then(data => {
      favoriteCount.value = (data.favorites || []).length;
    })
    .catch(err => console.error('Failed to fetch favorites count', err));

  // Fetch current user's comments count for challenge
  fetch(`${baseURL}/api/my/export`, { credentials: 'include' })
    .then(res => res.json())
    .then(data => {
      // The /api/my endpoint returns { favorites: [...], comments: [...] }
      commentCount.value = Array.isArray(data.comments) ? data.comments.length : 0;
    })
    .catch(err => console.error('Failed to fetch my comments count', err));
});

async function get_session(){
  fetch(`${baseURL}/api/session`, {
    method: 'GET',
    credentials: 'include'
  })
    .then(res => res.json())
    .then(data => {
      session_content.value = data
    })
    .catch(err => {
      console.error('❌ Failed to fetch session:', err);
    });


}





</script>

<style src="./home_section.css"></style>