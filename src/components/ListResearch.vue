<script setup lang="ts">
import { research } from '../../data/research'

function getSlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+/g, '-')
}
</script>

<template>
  <div>
    <template v-for="(paper, idx) in research" :key="idx">
      <div v-if="idx !== 0" class="pt-4" />

      <h2 :id="getSlug(paper.title)" tabindex="-1" class="mb-0" :style="{ marginBottom: '0.3rem' }">
        {{ paper.title }}
      </h2>

      <div class="text-sm opacity-75 pt-1">
        {{ paper.authorship }} • {{ paper.venue }}
      </div>

      <div class="mt-2">
        <a :href="paper.code" target="_blank" rel="noopener">Code</a>
      </div>
    </template>
    <div class="prose m-auto mt-8 mb-8 slide-enter animate-delay-500 print:hidden">
      <br>
      <span font-mono op50>> </span>
      <a href="/" class="font-mono op50 hover:op75">cd ..</a>
    </div>
  </div>
</template>
