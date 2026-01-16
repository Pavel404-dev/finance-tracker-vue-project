<template>
  <v-container>
    <h1 class="text-h4 mb-6">Dashboard</h1>
    
    <!-- Summary Cards -->
    <v-row class="mb-6">
      <v-col cols="12" md="4">
        <SummaryCard
          title="Balance"
          :amount="financeStore.totalBalance"
          icon="mdi-wallet"
          type="default"
          :currency="financeStore.currency"
        />
      </v-col>
      <v-col cols="12" md="4">
        <SummaryCard
          title="Income"
          :amount="financeStore.incomeTotal"
          icon="mdi-arrow-up-bold"
          type="income"
          :currency="financeStore.currency"
        />
      </v-col>
      <v-col cols="12" md="4">
        <SummaryCard
          title="Expenses"
          :amount="financeStore.expenseTotal"
          icon="mdi-arrow-down-bold"
          type="expense"
          :currency="financeStore.currency"
        />
      </v-col>
    </v-row>

    <!-- Action Buttons -->
    <v-row class="mb-6">
      <v-col cols="6" md="3">
        <BaseButton
          text="Add Income"
          color="success"
          icon="mdi-plus"
          block
          @click="openIncomeModal"
        />
      </v-col>
      <v-col cols="6" md="3">
        <BaseButton
          text="Add Expense"
          color="error"
          icon="mdi-minus"
          block
          @click="openExpenseModal"
        />
      </v-col>
    </v-row>

    <!-- Recent Transactions -->
    <h2 class="text-h5 mb-4">Recent Transactions</h2>
    <div v-if="financeStore.recentTransactions.length === 0" class="text-center py-8">
      <v-icon icon="mdi-cash-remove" size="64" color="grey"></v-icon>
      <p class="text-grey mt-4">No transactions</p>
    </div>
    <TransactionCard
      v-for="transaction in financeStore.recentTransactions"
      :key="transaction.id"
      :transaction="transaction"
      @delete="handleDelete"
    />

    <!-- Add Transaction Modal -->
    <AppModal
      v-model="showModal"
      :title="modalTitle"
      :icon="modalIcon"
      :confirm-text="'Add'"
      @confirm="addTransaction"
    >
      <v-form ref="form">
        <v-text-field
          v-model="newTransaction.title"
          label="Title"
          :rules="[v => !!v || 'Required field']"
          required
        ></v-text-field>
        <v-text-field
          v-model.number="newTransaction.amount"
          label="Amount"
          type="number"
          :rules="[v => v > 0 || 'Amount must be greater than 0']"
          required
        ></v-text-field>
        <v-select
          v-model="newTransaction.categoryId"
          :items="financeStore.categories"
          item-title="name"
          item-value="id"
          label="Category"
          :rules="[v => !!v || 'Select a category']"
          required
        ></v-select>
      </v-form>
    </AppModal>
  </v-container>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { mapStores } from 'pinia'
import { useFinanceStore } from '@/stores/finance'
import SummaryCard from '@/components/SummaryCard.vue'
import TransactionCard from '@/components/TransactionCard.vue'
import BaseButton from '@/components/BaseButton.vue'
import AppModal from '@/components/AppModal.vue'

interface NewTransaction {
  title: string
  amount: number
  categoryId: string | null
}

export default defineComponent({
  name: 'DashboardView',
  components: {
    SummaryCard,
    TransactionCard,
    BaseButton,
    AppModal
  },
  data(): { showModal: boolean; transactionType: 'income' | 'expense'; newTransaction: NewTransaction } {
    return {
      showModal: false,
      transactionType: 'income',
      newTransaction: {
        title: '',
        amount: 0,
        categoryId: null
      }
    }
  },
  computed: {
    ...mapStores(useFinanceStore),
    modalTitle(): string {
      return this.transactionType === 'income' ? 'Add Income' : 'Add Expense'
    },
    modalIcon(): string {
      return this.transactionType === 'income' ? 'mdi-plus-circle' : 'mdi-minus-circle'
    }
  },
  methods: {
    openIncomeModal(): void {
      this.transactionType = 'income'
      this.resetForm()
      this.showModal = true
    },
    openExpenseModal(): void {
      this.transactionType = 'expense'
      this.resetForm()
      this.showModal = true
    },
    resetForm(): void {
      this.newTransaction = {
        title: '',
        amount: 0,
        categoryId: null
      }
    },
    addTransaction(): void {
      if (!this.newTransaction.title || this.newTransaction.amount <= 0) {
        return
      }
      this.financeStore.addTransaction({
        ...this.newTransaction,
        type: this.transactionType
      })
      this.showModal = false
      this.resetForm()
    },
    handleDelete(id: string): void {
      this.financeStore.deleteTransaction(id)
    }
  },
  mounted(): void {
    this.financeStore.loadFromStorage()
  }
})
</script>
