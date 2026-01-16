<template>
  <v-card class="transaction-card mb-2" variant="outlined">
    <v-card-text class="d-flex align-center justify-space-between py-3">
      <div class="d-flex align-center">
        <v-avatar :color="categoryColor" size="40" class="mr-3">
          <v-icon :icon="categoryIcon" color="white"></v-icon>
        </v-avatar>
        <div>
          <div class="font-weight-medium">{{ transaction.title }}</div>
          <div class="text-caption text-grey">
            {{ formattedDate }} • {{ categoryName }}
          </div>
        </div>
      </div>
      <div class="d-flex align-center">
        <span 
          :class="['text-h6', 'font-weight-bold', amountClass]"
        >
          {{ amountPrefix }}{{ formattedAmount }}
        </span>
        <v-btn
          icon="mdi-delete"
          variant="text"
          size="small"
          color="error"
          class="ml-2"
          @click="$emit('delete', transaction.id)"
        ></v-btn>
      </div>
    </v-card-text>
  </v-card>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { mapStores } from 'pinia'
import { useFinanceStore, Transaction, Category } from '@/stores/finance'

export default defineComponent({
  name: 'TransactionCard',
  props: {
    transaction: {
      type: Object as PropType<Transaction>,
      required: true
    }
  },
  emits: ['delete'],
  computed: {
    ...mapStores(useFinanceStore),
    category(): Category {
      return this.financeStore.categories.find(
        (c: Category) => c.id === this.transaction.categoryId
      ) || { id: 0, name: 'Other', icon: 'mdi-help', color: '#757575' }
    },
    categoryName(): string {
      return this.category.name
    },
    categoryIcon(): string {
      return this.category.icon
    },
    categoryColor(): string {
      return this.category.color
    },
    formattedDate(): string {
      return new Date(this.transaction.date).toLocaleDateString('en-US')
    },
    formattedAmount(): string {
      return `${this.transaction.amount.toLocaleString('en-US')} ${this.financeStore.currency}`
    },
    amountPrefix(): string {
      return this.transaction.type === 'income' ? '+' : '-'
    },
    amountClass(): string {
      return this.transaction.type === 'income' ? 'text-success' : 'text-error'
    }
  }
})
</script>

<style scoped>
.transaction-card {
  transition: all 0.2s ease;
  background: rgba(30, 41, 59, 0.5) !important;
  border: 1px solid rgba(255, 255, 255, 0.05) !important;
  border-radius: 16px !important;
}

.transaction-card:hover {
  background: rgba(30, 41, 59, 0.8) !important;
  border-color: rgba(139, 92, 246, 0.3) !important;
  transform: translateX(4px);
}
</style>
