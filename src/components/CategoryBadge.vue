<template>
  <v-chip
    :color="color"
    :size="size"
    :prepend-icon="icon"
    variant="flat"
  >
    {{ name }}
  </v-chip>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'CategoryBadge',
  props: {
    name: {
      type: String,
      required: true
    },
    color: {
      type: String,
      default: 'primary'
    },
    icon: {
      type: String,
      default: ''
    },
    size: {
      type: String,
      default: 'default'
    }
  }
})
</script>
