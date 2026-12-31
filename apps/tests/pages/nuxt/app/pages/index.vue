<script setup lang="ts">
const isOn = useState('isOn')
</script>

<template>
  <div>
    <p><a href="#link">Link</a></p>
    <p><button>Button</button></p>
    <p><input aria-label="Text box" /></p>
    <p><button @click="isOn = false">Turn off</button></p>
    <p><NuxtLink to="/other">Other page</NuxtLink></p>
  </div>
</template>
