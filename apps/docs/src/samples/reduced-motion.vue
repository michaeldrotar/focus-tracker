<script setup lang="ts">
import { FocusRingArea } from 'vue-proper-focus/FocusRingArea'

defineProps<{ motion: 'auto' | 'always' | 'never' }>()
</script>

<template>
  <FocusRingArea color="tomato" :thickness="3" :motion="motion">
    <div />
  </FocusRingArea>
</template>
