<script setup>
import { ref, onMounted } from 'vue'
import { marked } from 'marked'

const readmeHtml = ref('')

onMounted(async () => {
  const res = await fetch('/README.md')
  const md = await res.text()
  readmeHtml.value = marked(md)
})
</script>

<template>
  <div class="markdown" v-html="readmeHtml"></div>
</template>

<style >
.markdown {
  padding: 2rem;
  line-height: 1.6;
  font-family: 'Noto Sans', sans-serif;
}
.markdown h1, .markdown h2 {
  margin-top: 1.5rem;
  font-weight: bold;
}
.markdown a {
  color: #3b82f6;
  text-decoration: underline;
}
.dark .markdown{



    color:white
}
.dark .markdown h1{ 



    color:white
}

</style>