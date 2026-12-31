<script setup lang="ts">
import { FocusRingArea } from 'vue-proper-focus/FocusRingArea'
import { UserFocusRing } from 'vue-proper-focus/UserFocusRing'
</script>

<template>
  <FocusRingArea color="royalblue" :thickness="3">
    <div>
      <FocusRingArea color="white">
        <header>
          <button>Get started</button>
          <button>Learn more</button>
        </header>
      </FocusRingArea>
      <button>Another button</button>
    </div>
  </FocusRingArea>
  <UserFocusRing />
</template>
