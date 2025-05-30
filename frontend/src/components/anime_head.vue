<template>
    <div class="media-header-bg">
    <div class="media-header-foreground">
        <div class="media-header-inner">
        <!-- Cover Image -->
        <div class="media-cover">
            <img :src="coverImg" alt="cover" />
        </div>
        <!-- Main Content -->
        <div class="media-main">
            <h1 class="media-title">WIND BREAKER Season 2</h1>
            <h2 class="media-subtitle">The second season of <em>WIND BREAKER</em>.</h2>
            <p class="media-description">
            Welcome back to Furin High School, an institution infamous for its population of brawny brutes who solve every conflict with a show of strength. Some of the students even formed a group, Bofurin, which protects the town. Haruka Sakura, a first-year student who moved in from out of town, is only interested in one thing: fighting his way to the top!
            </p>
            <p class="media-source">(Source: Crunchyroll, edited)</p>
            <div class="media-header-actions">
            <button class="btn blue">Add to List <span class="arrow">&#9660;</span></button>
            <button class="btn heart"><span class="icon-heart">&#10084;</span></button>
            </div>
        </div>
        </div>
        <!-- Tabs -->
        <div class="media-header-tabs">
        <div class="media-header-tab active">Overview</div>
        <div class="media-header-tab">Watch</div>
        <div class="media-header-tab">Characters</div>
        <div class="media-header-tab">Staff</div>
        <div class="media-header-tab">Stats</div>
        <div class="media-header-tab">Social</div>
        </div>
    </div>
    </div>
</template>

<script setup>
const coverImg =
  "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx178680-nIAhCizY46ZU.jpg";
</script>

<style>
/* --- Main Header Background --- */
.media-header-bg {
  width: 100vw;
  min-width: 100%;
  background: #181920;
  background-image: url('https://s4.anilist.co/file/anilistcdn/media/anime/banner/178680-t6SUzHDIlNwO.jpg'); /* Example banner, change as needed */
  background-size: cover;
  background-position: center 25%;
  position: relative;
  z-index: 0;
}

/* --- Dark Foreground Overlay --- */
.media-header-foreground {
  background: linear-gradient(90deg, rgba(24,25,32,0.97) 63%, rgba(24,25,32,0.75) 100%);
  padding: 36px 0 0 0;
  min-height: 420px;
  z-index: 1;
  width: 100%;
}

/* --- Inner layout: cover + content --- */
.media-header-inner {
  display: flex;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
  align-items: flex-start;
  gap: 38px;
}

.media-cover {
  flex-shrink: 0;
  width: 260px;
  margin-top: -48px;
  box-shadow: 0 6px 32px #1118, 0 1.5px 8px #1125;
  border-radius: 10px;
  overflow: hidden;
  background: #111;
}

.media-cover img {
  width: 100%;
  height: 385px;
  object-fit: cover;
  display: block;
}

/* --- Main text block --- */
.media-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  margin-top: 20px;
}

.media-title {
  font-size: 2.3rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.2em;
  margin-top: 0;
}

.media-subtitle {
  font-size: 1.3rem;
  font-weight: 400;
  color: #b7bacd;
  font-style: italic;
  margin: 0 0 1em 0;
}

.media-description {
  font-size: 1.12rem;
  line-height: 1.55;
  color: #e6e7ec;
  margin-bottom: 1.1em;
  max-width: 850px;
}

.media-source {
  color: #b2b7bd;
  font-size: 1rem;
  margin-bottom: 1.6em;
  font-style: italic;
}

/* --- Buttons --- */
.media-header-actions {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 6px;
}
.btn {
  border: none;
  font-size: 1.14rem;
  font-weight: 600;
  padding: 11px 28px;
  border-radius: 7px;
  background: #2939f6;
  color: #fff;
  cursor: pointer;
  transition: background 0.16s;
  outline: none;
  display: flex;
  align-items: center;
}
.btn.blue {
  background: #2196f3;
}
.btn.heart {
  background: #ee3457;
  padding: 11px 18px;
  font-size: 1.23rem;
  color: #fff;
  margin-left: 4px;
}
.icon-heart {
  font-size: 1.28em;
}
.arrow {
  font-size: 0.8em;
  margin-left: 8px;
}

/* --- Tabs --- */
.media-header-tabs {
  display: flex;
  align-items: center;
  gap: 44px;
  padding: 0 24px;
  max-width: 1100px;
  margin: 18px auto 0 auto;
  border-bottom: 2px solid #232232;
}
.media-header-tab {
  color: #b8bcd0;
  font-size: 1.13rem;
  font-weight: 500;
  padding: 14px 0 12px 0;
  cursor: pointer;
  position: relative;
  transition: color 0.13s;
}
.media-header-tab.active {
  color: #fff;
  font-weight: 700;
}
.media-header-tab.active::after {
  content: '';
  display: block;
  margin: 0 auto;
  width: 70%;
  height: 3px;
  background: #2196f3;
  border-radius: 2px;
  position: absolute;
  left: 0; right: 0; bottom: -2px;
}

/* Responsive tweaks */
@media (max-width: 900px) {
  .media-header-inner {
    flex-direction: column;
    align-items: center;
  }
  .media-main {
    margin-top: 0;
    width: 100%;
  }
  .media-cover {
    margin-top: 0;
    width: 90vw;
    max-width: 320px;
  }
}
</style>