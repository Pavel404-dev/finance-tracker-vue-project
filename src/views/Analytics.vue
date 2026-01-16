<template>
  <v-container>
    <h1 class="text-h4 mb-6">Analytics</h1>

    <!-- Summary Cards -->
    <v-row class="mb-6">
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>
            <v-icon icon="mdi-chart-pie" class="mr-2"></v-icon>
            Expenses by Category
          </v-card-title>
          <v-card-text>
            <div v-if="expenseCategories.length === 0" class="text-center py-4">
              <v-icon icon="mdi-chart-arc" size="48" color="grey"></v-icon>
              <p class="text-grey mt-2">No expense data</p>
            </div>
            <div v-else>
              <div 
                v-for="item in expenseCategories" 
                :key="item.categoryId"
                class="mb-4"
              >
                <div class="d-flex justify-space-between mb-1">
                  <div class="d-flex align-center">
                    <CategoryBadge
                      :name="item.category.name"
                      :color="item.category.color"
                      :icon="item.category.icon"
                      size="small"
                    />
                  </div>
                  <span>{{ item.amount.toLocaleString('en-US') }} {{ financeStore.currency }}</span>
                </div>
                <v-progress-linear
                  :model-value="item.percentage"
                  :color="item.category.color"
                  height="8"
                  rounded
                ></v-progress-linear>
                <div class="text-caption text-right text-grey">{{ item.percentage.toFixed(1) }}%</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>
            <v-icon icon="mdi-chart-bar" class="mr-2"></v-icon>
            General Statistics
          </v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon icon="mdi-counter" color="primary"></v-icon>
                </template>
                <v-list-item-title>Total Transactions</v-list-item-title>
                <template v-slot:append>
                  <strong>{{ financeStore.transactions.length }}</strong>
                </template>
              </v-list-item>
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon icon="mdi-arrow-up-bold" color="success"></v-icon>
                </template>
                <v-list-item-title>Average Income</v-list-item-title>
                <template v-slot:append>
                  <strong class="text-success">{{ averageIncome }} {{ financeStore.currency }}</strong>
                </template>
              </v-list-item>
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon icon="mdi-arrow-down-bold" color="error"></v-icon>
                </template>
                <v-list-item-title>Average Expense</v-list-item-title>
                <template v-slot:append>
                  <strong class="text-error">{{ averageExpense }} {{ financeStore.currency }}</strong>
                </template>
              </v-list-item>
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon icon="mdi-trophy" color="warning"></v-icon>
                </template>
                <v-list-item-title>Max Expense</v-list-item-title>
                <template v-slot:append>
                  <strong>{{ maxExpense }} {{ financeStore.currency }}</strong>
                </template>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Income vs Expense -->
    <v-card>
      <v-card-title>
        <v-icon icon="mdi-scale-balance" class="mr-2"></v-icon>
        Income vs Expenses
      </v-card-title>
      <v-card-text>
        <div class="d-flex align-center mb-2">
          <span class="mr-2">Income</span>
          <v-progress-linear
            :model-value="incomePercentage"
            color="success"
            height="20"
            rounded
            class="flex-grow-1"
          >
            <template v-slot:default>
              {{ financeStore.incomeTotal.toLocaleString('en-US') }} {{ financeStore.currency }}
            </template>
          </v-progress-linear>
        </div>
        <div class="d-flex align-center">
          <span class="mr-2">Expenses</span>
          <v-progress-linear
            :model-value="expensePercentage"
            color="error"
            height="20"
            rounded
            class="flex-grow-1"
          >
            <template v-slot:default>
              {{ financeStore.expenseTotal.toLocaleString('en-US') }} {{ financeStore.currency }}
            </template>
          </v-progress-linear>
        </div>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { mapStores } from 'pinia'
import { useFinanceStore } from '@/stores/finance'
import CategoryBadge from '@/components/CategoryBadge.vue'

export default defineComponent({
  name: 'AnalyticsView',
  components: {
    CategoryBadge
  },
  computed: {
    ...mapStores(useFinanceStore),
    expenseCategories() {
      const byCategory = this.financeStore.transactionsByCategory
      const total = this.financeStore.expenseTotal
      
      return Object.entries(byCategory)
        .map(([categoryId, amount]) => ({
          categoryId: Number(categoryId),
          amount,
          percentage: total > 0 ? (amount / total) * 100 : 0,
          category: this.financeStore.categories.find(c => c.id === Number(categoryId)) || {
            name: 'Other',
            icon: 'mdi-help',
            color: '#757575'
          }
        }))
        .sort((a, b) => b.amount - a.amount)
    },
    averageIncome() {
      const incomes = this.financeStore.transactions.filter(t => t.type === 'income')
      if (incomes.length === 0) return 0
      return Math.round(this.financeStore.incomeTotal / incomes.length).toLocaleString('en-US')
    },
    averageExpense() {
      const expenses = this.financeStore.transactions.filter(t => t.type === 'expense')
      if (expenses.length === 0) return 0
      return Math.round(this.financeStore.expenseTotal / expenses.length).toLocaleString('en-US')
    },
    maxExpense() {
      const expenses = this.financeStore.transactions.filter(t => t.type === 'expense')
      if (expenses.length === 0) return 0
      return Math.max(...expenses.map(t => t.amount)).toLocaleString('en-US')
    },
    totalFlow() {
      return this.financeStore.incomeTotal + this.financeStore.expenseTotal
    },
    incomePercentage() {
      if (this.totalFlow === 0) return 50
      return (this.financeStore.incomeTotal / this.totalFlow) * 100
    },
    expensePercentage() {
      if (this.totalFlow === 0) return 50
      return (this.financeStore.expenseTotal / this.totalFlow) * 100
    }
  },
  mounted(): void {
    this.financeStore.loadFromStorage()
  }
})
</script>
