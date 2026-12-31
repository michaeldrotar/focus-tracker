<script setup lang="ts">
import { ref } from 'vue'
import { FocusRingArea } from 'vue-proper-focus/FocusRingArea'
import { UserFocusRing } from 'vue-proper-focus/UserFocusRing'
import Card from './Card.vue'

const look = { color: '#f00', thickness: 3 }
const color = ref('#00f')
const isShown = ref(true)
const isOpen = ref(false)
const isBroken = ref(false)
</script>

<template>
  <FocusRingArea v-bind="look" :color="color">
    <p><button @click="color = look.color">Change color</button></p>
  </FocusRingArea>
  <p><button @click="isShown = !isShown">Hide or show</button></p>
  <FocusRingArea v-bind="look">
    <p v-if="isShown"><button>Hidden or shown</button></p>
  </FocusRingArea>
  <FocusRingArea v-bind="look">
    <Card />
  </FocusRingArea>
  <p><button @click="isOpen = true">Open</button></p>
  <Teleport to="body">
    <FocusRingArea v-bind="look">
      <div v-if="isOpen"><button>In a modal</button></div>
    </FocusRingArea>
  </Teleport>
  <p><button @click="isBroken = true">Break</button></p>
  <FocusRingArea v-if="isBroken">
    <p>One</p>
    <p>Two</p>
  </FocusRingArea>
  <UserFocusRing />
</template>
