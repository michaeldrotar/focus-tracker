<script setup lang="ts">
import { FocusRingArea } from 'vue-proper-focus/FocusRingArea'
import { UserFocusRing } from 'vue-proper-focus/UserFocusRing'
</script>

<template>
  <FocusRingArea color="tomato" :thickness="3">
    <div />
  </FocusRingArea>
  <UserFocusRing />
</template>
