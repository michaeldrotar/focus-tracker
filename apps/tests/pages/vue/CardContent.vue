<script setup lang="ts">
import { ref } from 'vue'

const isEditing = ref(false)
</script>

<template>
  <form v-if="isEditing" @submit.prevent>
    <button>Save</button>
  </form>
  <p v-else><button @click="isEditing = true">Edit</button></p>
</template>
