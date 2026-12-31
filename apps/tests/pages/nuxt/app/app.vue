<script setup lang="ts">
import { FocusRingArea } from 'vue-proper-focus/FocusRingArea'
</script>

<template>
  <FocusRingArea color="#f00" contrast-color="#00f" :thickness="3">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </FocusRingArea>
</template>
