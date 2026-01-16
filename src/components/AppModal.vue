<template>
  <v-dialog v-model="dialogVisible" :max-width="maxWidth" persistent>
    <v-card>
      <v-card-title class="d-flex align-center">
        <v-icon v-if="icon" :icon="icon" class="mr-2"></v-icon>
        {{ title }}
        <v-spacer></v-spacer>
        <v-btn icon="mdi-close" variant="text" @click="close"></v-btn>
      </v-card-title>
      <v-divider></v-divider>
      <v-card-text>
        <slot></slot>
      </v-card-text>
      <v-divider></v-divider>
      <v-card-actions>
        <v-spacer></v-spacer>
        <slot name="actions">
          <v-btn color="grey" variant="text" @click="close">
            Cancel
          </v-btn>
          <v-btn color="primary" variant="elevated" @click="confirm">
            {{ confirmText }}
          </v-btn>
        </slot>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'AppModal',
  props: {
    modelValue: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: 'Modal Window'
    },
    icon: {
      type: String,
      default: ''
    },
    maxWidth: {
      type: [String, Number],
      default: 500
    },
    confirmText: {
      type: String,
      default: 'Confirm'
    }
  },
  emits: ['update:modelValue', 'confirm', 'close'],
  computed: {
    dialogVisible: {
      get(): boolean {
        return this.modelValue
      },
      set(value: boolean): void {
        this.$emit('update:modelValue', value)
      }
    }
  },
  methods: {
    close(): void {
      this.dialogVisible = false
      this.$emit('close')
    },
    confirm(): void {
      this.$emit('confirm')
    }
  }
})
</script>
