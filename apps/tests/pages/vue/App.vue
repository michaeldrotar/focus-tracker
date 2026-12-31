<script setup lang="ts">
import { ref } from 'vue'
import { FocusRingArea } from 'vue-proper-focus/FocusRingArea'
import { UserFocusRing } from 'vue-proper-focus/UserFocusRing'

const isOn = ref(true)
</script>

<template>
  <FocusRingArea color="#f00" contrast-color="#00f" :thickness="3">
    <main>
      <p><a href="#link">Link</a></p>
      <p><button>Button</button></p>
      <p><input aria-label="Text box" /></p>
      <p><button @click="isOn = false">Turn off</button></p>
    </main>
  </FocusRingArea>
  <UserFocusRing v-if="isOn" />
</template>
