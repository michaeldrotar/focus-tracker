<script setup lang="ts">
import { FocusRingArea } from 'vue-proper-focus/FocusRingArea'
import { UserFocusRing } from 'vue-proper-focus/UserFocusRing'
</script>

<template>
  <FocusRingArea color="tomato" ring-class="ring-corners" :thickness="0">
    <div />
  </FocusRingArea>
  <UserFocusRing />
</template>
