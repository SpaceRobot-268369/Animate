<template>
    <div class="anime-intro-wrap">
        <!-- LEFT SIDEBAR -->
        <div class="anime-intro-sidebar">
            <!-- Meta Info -->
            <div class="anime-meta">
                <!-- <div class="meta-badge"><span>Unfinished!! ⭐ #453 Highest Rated All Time</span></div>
                <div class="meta-badge"><span>Unfinished!! ⭐ #12 Highest Rated 2025</span></div> -->

                <h2 class="meta-title">Metadata</h2>
                <!-- <div v-for="item in metadata" :key="item.label" class="meta-section">
                    <div v-if="item.label !=='Tags' && item.label !=='Streaming'" class="meta-label">{{ item.label }}</div>
                    <div v-if="item.label !=='Tags' && item.label !=='Streaming'" class="meta-value">{{ item.value }}</div>
                </div> -->

                <div v-for="(item, key) in metadata" :key="key" class="meta-section">
                    <span v-if="key !=='characters' && key !=='staffs' && key !=='streaming' && key !=='tags' && key !=='relations' && key !=='hashtag'" class="meta-label">{{ item.label }}:</span>
                    <span v-if="key !=='characters' && key !=='staffs' && key !=='streaming' && key !=='tags' && key !=='relations' && key !=='hashtag'" class="meta-value">{{ item.value }}</span>
                </div>
            
            </div>

            
            <!-- Tags -->
            <br>
            <h2 class="meta-title">Tags</h2>
            <div class="anime-tags">
                <span v-for="tag in metadata.tags.value" :key="tag" class="tag">{{ tag }}</span>
            </div>

            <!-- External Links -->
            <br>
            <!-- <h2>Streaming</h2>
            <div class="anime-links"> -->
                <!-- <a class="watch-link" 
                    v-for="streaming_platform in metadata[metadata.length - 1].value" 
                    :key="streaming_platform" 
                    :href="streaming_platform.address">{{ streaming_platform.platform }}
                </a> -->
            <!-- </div> -->
            
        </div>

        <!-- RIGHT MAIN CONTENT -->
        <div class="anime-intro-main">
        <!-- Relations -->
        <div class="block relations-block">
          <div class="char-section-title" @click="showRelations = !showRelations">
            <span>{{ showRelations ? '▼' : '▶' }}</span> Relations
          </div>
          <div class="relations-items" v-show="showRelations">
            <div class="relation-item" v-for="relation in metadata.relations.value" :key="relation.id">
              <a :href="`/anime/id/${relation.id}`">
                <img class="relation-img" :src="relation.coverImage" alt="cover" />
              </a>
              <div>
                <a :href="`/anime/id/${relation.id}`">
                  <div class="relation-title">{{ relation.title }}</div>
                </a>
                <div class="relation-type">{{ relation.relationType }}</div>
                <div class="relation-format">{{ relation.format }}</div>
                <div class="relation-format">{{ relation.status }}</div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Characters -->
        <div class="block characters-block">
        <div class="char-section-title" @click="showCharacters = !showCharacters">
           <span>{{ showCharacters ? '▼' : '▶' }}</span>Characters
        </div>

        <div class="character-list" v-show="showCharacters">
          <div
            class="character-row"
            v-for="char in metadata.characters.value"
            :key="char.name"
          >
            <img class="character-img" :src="char.image" :alt="char.name" />
            <div class="character-info">
              <div class="character-name">{{ char.name }}</div>
              <div class="character-role">{{ char.role }}</div>
            </div>
            <div class="va-info">
              <img class="va-img" :src="char.vaImage" :alt="char.vaName" />
              <div class="va-name">{{ char.vaName }}</div>
              <div class="va-lang">{{ char.vaLanguage }}</div>
            </div>
          </div>
        </div>
        </div>
        

        <!-- Staff -->
        <div class="block staff-block">
          <div class="char-section-title" @click="showStaff = !showStaff">
            <span>{{ showStaff ? '▼' : '▶' }}</span> Staff
          </div>
          <div class="staff-list" v-show="showStaff">
            <div class="staff-row" v-for="staff in metadata.staffs.value" :key="staff.name">
              <img v-if="staff.img" class="staff-img" :src="staff.img" :alt="staff.name" />
              <div class="staff-info">
                <div class="staff-name">{{ staff.name }}</div>
                <div class="staff-role">{{ staff.role }}</div>
              </div>
            </div>
          </div>
        </div>


        <div class="block streaming-block" v-if="metadata.streaming.value.length">
          <div class="char-section-title" @click="showStreaming = !showStreaming">
            <span>{{ showStreaming ? '▼' : '▶' }}</span> Streaming Episodes
          </div>
          <div class="streaming-list" v-show="showStreaming">
            <div class="streaming-row" v-for="(ep, idx) in response_data.data.Media.streamingEpisodes" :key="idx">
              <img class="streaming-thumb" :src="ep.thumbnail" :alt="ep.title" />
              <div class="streaming-info">
                <div class="streaming-title">{{ ep.title }}</div>
                <a class="streaming-link" :href="ep.url" target="_blank">Watch on {{ ep.site }}</a>
              </div>
            </div>
          </div>
        </div>



        <div class="block comment-block">
        <!-- ...more blocks like Status Distribution, Recommendations, etc. -->
              <comment_section/>
        </div>
      </div>  
    </div>
</template>




<script setup>
// import { meta } from 'eslint-plugin-vue';
import comment_section from './comment_section.vue'


import {ref, onMounted, inject, reactive, computed} from 'vue'
const currentPath = inject('currentPath')  // this returns object
const response_data = ref({})
const characters = ref([]);
const showRelations = ref(true);  // new
const showStaff = ref(true); 
const showAll = ref(false)
const showCharacters = ref(true)
const showStreaming = ref(true);
const displayedCharacters = computed(() => {
  return showAll.value || !hasExtraCharacters.value
    ? allCharacters.value
    : allCharacters.value.slice(0, 3);
});

const allCharacters = computed(() => metadata.value.characters.value);


const hasExtraCharacters = computed(() => allCharacters.value.length > 3);




// modify metadata here, the page will be automatically re-rendered.
const metadata = ref({
  airing: { label: 'Airing', value: '?', class: 'blue' },
  format: { label: 'Format', value: '?' },
  episodes: { label: 'Episodes', value: '?' },
  episodeDuration: { label: 'Episode Duration', value: '?' },
  status: { label: 'Status', value: '?' },
  startDate: { label: 'Start Date', value: '?' },
  endDate: { label: 'End Date', value: '?' },
  season: { label: 'Season', value: '?' },
  averageScore: { label: 'Average Score', value: '?' },
  popularity: { label: 'Popularity', value: '?' },
  favorites: { label: 'Favorites', value: '?' },
  studios: { label: 'Studios', value: '?' },
  source: { label: 'Source', value: '?' },
  hashtag: { label: 'Hashtag', value: '?' },
  tags: { label: 'Tags', value: ['?'] },
  streaming: { label: 'Streaming', value: [] },
  relations: { label: 'Relations', value: [] },
  characters: { label: 'Characters', value: [] },
  staffs: { label: 'Staffs', value: [] }
})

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

  metadata.value = {
    airing: {
      label: 'Airing',
      value: media.airingSchedule?.nodes.length > 0
        ? `Ep ${media.airingSchedule.nodes[0].episode}: ${formatTime(media.airingSchedule.nodes[0].timeUntilAiring)}`
        : 'Finished',
      class: 'blue'
    },
    format: { label: 'Format', value: media.format || '' },
    episodes: { label: 'Episodes', value: media.episodes || '' },
    episodeDuration: { label: 'Episode Duration', value: media.duration ? `${media.duration} mins` : '' },
    status: { label: 'Status', value: media.status || '' },
    startDate: { label: 'Start Date', value: media.startDate ? formatDate(media.startDate) : '' },
    endDate: { label: 'End Date', value: media.endDate ? formatDate(media.endDate) : '' },
    season: {
      label: 'Season',
      value: media.season && media.seasonYear ? `${capitalize(media.season)} ${media.seasonYear}` : ''
    },
    averageScore: { label: 'Average Score', value: media.averageScore ? `${media.averageScore}%` : '' },
    popularity: { label: 'Popularity', value: media.popularity?.toLocaleString() || '' },
    favorites: { label: 'Favorites', value: media.favourites?.toLocaleString() || '' },
    studios: {
      label: 'Studios',
      value: media.studios.nodes.map(node => node.name).join(', ')
    },
    source: {
      label: 'Source',
      value: media.source ? capitalize(media.source.replace(/_/g, ' ')) : ''
    },
    hashtag: { label: 'Hashtag', value: media.hashtag || 'None' },
    tags: { label: 'Tags', value: media.genres || [] },
    streaming: {
      label: 'Streaming',
      value: media.streamingEpisodes?.map(ep => ({
        platform: ep.site,
        address: ep.url
      })) || []
    },
    relations: {
      label: 'Relations',
      value: media.relations.edges.map(edge => ({
        id: edge.node.id,
        relationType: edge.relationType,
        title: edge.node.title.romaji || '',
        format: edge.node.format,
        status: edge.node.status,
        coverImage: edge.node.coverImage?.large || ''
      })) || []
    },
    characters: {
      label: 'Characters',
      value: media.characters.edges.map(edge => ({
        role: edge.role,
        name: edge.node.name.full || '',
        native: edge.node.name.native || '',
        image: edge.node.image.large || '',
        vaName: edge.voiceActors?.[0]?.name.full || '',
        vaImage: edge.voiceActors?.[0]?.image.large || '',
        vaLanguage: edge.voiceActors?.[0]?.language || '' 
      })) || []
    },
    staffs: {
      label: 'Staffs',
      value: media.staff.edges.map(edge => ({
        role: edge.role,
        name: edge.node.name.full || '',
        native: edge.node.name.native || '',
        image: edge.node.image.large || '',
        vaName: edge.voiceActors?.[0]?.name.full || '',
        vaImage: edge.voiceActors?.[0]?.image.large || '' 
      })) || []
    }
  };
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
    // get_relations_info();
    // console.log(relations.value)
})





</script>



<style src="./anime_description.css"></style>