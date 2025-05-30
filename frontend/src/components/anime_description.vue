<template>
    <div class="anime-intro-wrap">
        <!-- LEFT SIDEBAR -->
        <div class="anime-intro-sidebar">
            <!-- Meta Info -->
            <div class="anime-meta">
                <div class="meta-badge"><span>⭐ #453 Highest Rated All Time</span></div>
                <div class="meta-badge"><span>⭐ #12 Highest Rated 2025</span></div>
                <div class="meta-section">
                <div class="meta-label">Airing</div>
                <div class="meta-value blue">Ep 10: 6d 14m</div>
                </div>
                <div class="meta-section"><span class="meta-label">Format</span><span class="meta-value">TV</span></div>
                <div class="meta-section"><span class="meta-label">Episodes</span><span class="meta-value">12</span></div>
                <div class="meta-section"><span class="meta-label">Episode Duration</span><span class="meta-value">24 mins</span></div>
                <div class="meta-section"><span class="meta-label">Status</span><span class="meta-value">Releasing</span></div>
                <div class="meta-section"><span class="meta-label">Start Date</span><span class="meta-value">Apr 4, 2025</span></div>
                <div class="meta-section"><span class="meta-label">End Date</span><span class="meta-value">Jun 20, 2025</span></div>
                <div class="meta-section"><span class="meta-label">Season</span><span class="meta-value">Spring 2025</span></div>
                <div class="meta-section"><span class="meta-label">Average Score</span><span class="meta-value">77%</span></div>
                <div class="meta-section"><span class="meta-label">Popularity</span><span class="meta-value">59,618</span></div>
                <div class="meta-section"><span class="meta-label">Favorites</span><span class="meta-value">1,298</span></div>
                <div class="meta-section"><span class="meta-label">Studios</span><span class="meta-value">CloverWorks</span></div>
                <div class="meta-section"><span class="meta-label">Source</span><span class="meta-value">Manga</span></div>
                <div class="meta-section"><span class="meta-label">Hashtag</span><span class="meta-value">#ウィンブレ</span></div>
            </div>
            <!-- Tags -->
            <div class="anime-tags">
                <span class="tag">Action</span>
                <span class="tag">Comedy</span>
                <span class="tag">Drama</span>
                <span class="tag">Delinquents</span>
                <span class="tag">Shounen</span>
                <span class="tag">Found Family</span>
                <span class="tag">Primarily Male Cast</span>
                <!-- ... -->
            </div>
            <!-- External Links -->
            <div class="anime-links">
                <a class="watch-link" href="https://www.crunchyroll.com/series/G3KHEVDPE/wind-breaker" target="_blank">Watch on Crunchyroll</a>
                <a class="watch-link" href="https://www.bilibili.tv/en/media/2124917" target="_blank">Watch on Bilibili</a>
                <!-- ...more links -->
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

<style>


.anime-intro-wrap {
  display: flex;
  max-width: 1240px;
  margin: 32px auto 0 auto;
  gap: 38px;
  color: #f4f4f4;
  font-family: "Overpass", Arial, sans-serif;
}

/* SIDEBAR */
.anime-intro-sidebar {
  min-width: 270px;
  max-width: 310px;
  background: #202127;
  border-radius: 10px;
  padding: 28px 20px 24px 22px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.anime-meta {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.meta-badge {
  background: #23262d;
  color: #ffc94b;
  font-weight: 600;
  font-size: 1.07rem;
  border-radius: 7px;
  padding: 7px 16px 7px 12px;
  margin-bottom: 2px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.meta-section {
  display: flex;
  justify-content: space-between;
  font-size: 1rem;
  color: #bcc8e2;
  padding: 2px 0;
}
.meta-label {
  font-weight: 500;
}
.meta-value.blue {
  color: #26d0ff;
}
.anime-tags {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.anime-tags .tag {
  background: #293357;
  color: #71ffe0;
  padding: 3px 10px;
  font-size: 0.97rem;
  border-radius: 8px;
}
.anime-links {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.watch-link {
  background: #252c47;
  color: #3cf2ff;
  text-decoration: none;
  font-weight: 600;
  border-radius: 8px;
  padding: 8px 14px;
  transition: background 0.15s;
}
.watch-link:hover {
  background: #2754c7;
  color: #fff;
}

/* MAIN CONTENT */
.anime-intro-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.block {
  background: #23242b;
  border-radius: 10px;
  padding: 22px 24px;
  margin-bottom: 18px;
}
.relations-title, .section-title {
  font-size: 1.15rem;
  color: #4ef7e6;
  font-weight: 700;
  margin-bottom: 12px;
}
.relations-items {
  display: flex;
  gap: 28px;
}
.relation-item {
  display: flex;
  gap: 14px;
  align-items: center;
  background: #1c1d24;
  border-radius: 7px;
  padding: 10px 14px;
  min-width: 210px;
}
.relation-img {
  width: 60px;
  height: 84px;
  border-radius: 6px;
  object-fit: cover;
}
.relation-type {
  color: #50b6f7;
  font-size: 0.95em;
  font-weight: 700;
}
.relation-type.green {
  color: #8bff86;
}
.relation-title {
  font-size: 1.12em;
  font-weight: 600;
  color: #f9f9fc;
}
.relation-format {
  font-size: 0.97em;
  color: #b3bdd4;
}

.characters-block .character-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.character-row {
  display: flex;
  align-items: center;
  gap: 15px;
  background: #252632;
  border-radius: 7px;
  padding: 7px 13px;
}
.character-img {
  width: 54px;
  height: 54px;
  border-radius: 8px;
  object-fit: cover;
}
.character-info {
  flex: 1;
}
.character-name {
  font-weight: 600;
  color: #fff;
}
.character-role {
  color: #92ecff;
  font-size: 0.98em;
}

.va-info {
  display: flex;
  align-items: center;
  gap: 10px;
}
.va-img {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  object-fit: cover;
}
.va-name {
  font-size: 0.98em;
  font-weight: 500;
  color: #fff;
}
.va-lang {
  font-size: 0.95em;
  color: #bbb;
}

.staff-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.staff-row {
  display: flex;
  align-items: center;
  gap: 13px;
  background: #252632;
  border-radius: 7px;
  padding: 7px 13px;
}
.staff-img {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  object-fit: cover;
}
.staff-info {
  flex: 1;
}
.staff-name {
  font-weight: 600;
  color: #fff;
}
.staff-role {
  color: #92ecff;
  font-size: 0.98em;
}
</style>