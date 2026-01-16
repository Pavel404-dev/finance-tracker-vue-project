<template>
  <v-card :class="['summary-card', cardClass]" variant="flat">
    <v-card-text class="pa-5">
      <div class="d-flex align-center justify-space-between">
        <div>
          <div class="text-caption text-uppercase text-medium-emphasis mb-1">{{ title }}</div>
          <div class="text-h4 font-weight-bold">{{ formattedAmount }}</div>
        </div>
        <v-avatar :class="['icon-avatar', iconClass]" size="56">
          <v-icon :icon="icon" size="28"></v-icon>
        </v-avatar>
      </div>
    </v-card-text>
  </v-card>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'

type CardType = 'default' | 'income' | 'expense'

export default defineComponent({
  name: 'SummaryCard',
  props: {
    title: {
      type: String,
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    icon: {
      type: String,
      default: 'mdi-currency-usd'
    },
    type: {
      type: String as PropType<CardType>,
      default: 'default'
    },
    currency: {
      type: String,
      default: '$'
    }
  },
  computed: {
    cardClass(): string {
      const classes: Record<CardType, string> = {
        income: 'card-income',
        expense: 'card-expense',
        default: 'card-balance'
      }
      return classes[this.type as CardType]
    },
    iconClass(): string {
      const classes: Record<CardType, string> = {
        income: 'icon-income',
        expense: 'icon-expense',
        default: 'icon-balance'
      }
      return classes[this.type as CardType]
    },
    formattedAmount(): string {
      return `${this.currency}${this.amount.toLocaleString('en-US')}`
    }
  }
})
</script>

<style scoped>
.summary-card {
  min-width: 200px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: transform 0.2s, box-shadow 0.2s;
}

.summary-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}

.card-balance {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(6, 182, 212, 0.15) 100%) !important;
}

.card-income {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(52, 211, 153, 0.15) 100%) !important;
}

.card-expense {
  background: linear-gradient(135deg, rgba(244, 63, 94, 0.15) 0%, rgba(251, 113, 133, 0.15) 100%) !important;
}

.icon-avatar {
  border-radius: 16px !important;
}

.icon-balance {
  background: linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%) !important;
}

.icon-income {
  background: linear-gradient(135deg, #10B981 0%, #34D399 100%) !important;
}

.icon-expense {
  background: linear-gradient(135deg, #F43F5E 0%, #FB7185 100%) !important;
}
</style>
