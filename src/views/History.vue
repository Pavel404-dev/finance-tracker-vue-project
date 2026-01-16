<template>
  <v-container>
    <h1 class="text-h4 mb-6">Transaction History</h1>

    <!-- Filters -->
    <v-row class="mb-4">
      <v-col cols="12" md="4">
        <v-select
          v-model="filterType"
          :items="typeOptions"
          label="Type"
          clearable
        ></v-select>
      </v-col>
      <v-col cols="12" md="4">
        <v-select
          v-model="filterCategory"
          :items="financeStore.categories"
          item-title="name"
          item-value="id"
          label="Category"
          clearable
        ></v-select>
      </v-col>
      <v-col cols="12" md="4">
        <v-text-field
          v-model="searchQuery"
          label="Search"
          prepend-inner-icon="mdi-magnify"
          clearable
        ></v-text-field>
      </v-col>
    </v-row>

    <!-- Transactions List -->
    <div v-if="filteredTransactions.length === 0" class="text-center py-8">
      <v-icon icon="mdi-file-search-outline" size="64" color="grey"></v-icon>
      <p class="text-grey mt-4">No transactions found</p>
    </div>
    <TransactionCard
      v-for="transaction in filteredTransactions"
      :key="transaction.id"
      :transaction="transaction"
      @delete="handleDelete"
    />

    <!-- Summary -->
    <v-card v-if="filteredTransactions.length > 0" class="mt-4" variant="tonal">
      <v-card-text>
        <div class="d-flex justify-space-between">
          <span>Total transactions:</span>
          <strong>{{ filteredTransactions.length }}</strong>
        </div>
        <div class="d-flex justify-space-between mt-2">
          <span>Total income:</span>
          <strong class="text-success">+{{ filteredIncomeTotal }} {{ financeStore.currency }}</strong>
        </div>
        <div class="d-flex justify-space-between mt-2">
          <span>Total expenses:</span>
          <strong class="text-error">-{{ filteredExpenseTotal }} {{ financeStore.currency }}</strong>
        </div>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { mapStores } from 'pinia'
import { useFinanceStore, type Transaction } from '@/stores/finance'
import TransactionCard from '@/components/TransactionCard.vue'

interface TypeOption {
  title: string
  value: 'income' | 'expense'
}

export default defineComponent({
  name: 'HistoryView',
  components: {
    TransactionCard
  },
  data(): { filterType: string | null; filterCategory: string | null; searchQuery: string; typeOptions: TypeOption[] } {
    return {
      filterType: null,
      filterCategory: null,
      searchQuery: '',
      typeOptions: [
        { title: 'Income', value: 'income' },
        { title: 'Expenses', value: 'expense' }
      ]
    }
  },
  computed: {
    ...mapStores(useFinanceStore),
    filteredTransactions(): Transaction[] {
      let result = [...this.financeStore.transactions]
      
      if (this.filterType) {
        result = result.filter(t => t.type === this.filterType)
      }
      
      if (this.filterCategory) {
        result = result.filter(t => t.categoryId === this.filterCategory)
      }
      
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        result = result.filter(t => 
          t.title.toLowerCase().includes(query)
        )
      }
      
      return result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    },
    filteredIncomeTotal(): string {
      return this.filteredTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0)
        .toLocaleString('en-US')
    },
    filteredExpenseTotal(): string {
      return this.filteredTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0)
        .toLocaleString('en-US')
    }
  },
  methods: {
    handleDelete(id: string): void {
      this.financeStore.deleteTransaction(id)
    }
  },
  mounted(): void {
    this.financeStore.loadFromStorage()
  }
})
</script>
