<script setup lang="ts">
import { UserFocusRing } from 'vue-proper-focus/UserFocusRing'

const isOn = useState('isOn', () => true)
</script>

<template>
  <main>
    <slot />
    <UserFocusRing v-if="isOn" />
  </main>
</template>
