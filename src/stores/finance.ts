import { defineStore } from 'pinia'

export interface Transaction {
  id: number
  title: string
  amount: number
  type: 'income' | 'expense'
  categoryId: number
  date: string
}

export interface Category {
  id: number
  name: string
  icon: string
  color: string
}

export interface FinanceState {
  transactions: Transaction[]
  categories: Category[]
  currency: string
}

export const useFinanceStore = defineStore('finance', {
  state: (): FinanceState => ({
    transactions: [],
    categories: [
      { id: 1, name: 'Food', icon: 'mdi-food', color: '#FF5722' },
      { id: 2, name: 'Transport', icon: 'mdi-car', color: '#2196F3' },
      { id: 3, name: 'Entertainment', icon: 'mdi-movie', color: '#9C27B0' },
      { id: 4, name: 'Utilities', icon: 'mdi-home', color: '#607D8B' },
      { id: 5, name: 'Salary', icon: 'mdi-cash', color: '#4CAF50' },
      { id: 6, name: 'Other', icon: 'mdi-dots-horizontal', color: '#795548' }
    ],
    currency: '$'
  }),

  getters: {
    totalBalance(state): number {
      return state.transactions.reduce((sum, t) => {
        return t.type === 'income' ? sum + t.amount : sum - t.amount
      }, 0)
    },
    incomeTotal(state): number {
      return state.transactions
          .filter(t => t.type === 'income')
          .reduce((sum, t) => sum + t.amount, 0)
    },
    expenseTotal(state): number {
      return state.transactions
          .filter(t => t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0)
    },
    recentTransactions(state): Transaction[] {
      return [...state.transactions]
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .slice(0, 5)
    },
    transactionsByCategory(state): Record<number, number> {
      const result: Record<number, number> = {}
      state.transactions
          .filter(t => t.type === 'expense')
          .forEach(t => {
            if (!result[t.categoryId]) {
              result[t.categoryId] = 0
            }
            result[t.categoryId] += t.amount
          })
      return result
    }
  },

  actions: {
    addTransaction(transaction: Omit<Transaction, 'id' | 'date'>): void {
      const newTransaction: Transaction = {
        ...transaction,
        id: Date.now(),
        date: new Date().toISOString()
      }
      this.transactions.push(newTransaction)
      this.saveToLocalStorage()
    },
    deleteTransaction(id: number): void {
      const index = this.transactions.findIndex(t => t.id === id)
      if (index !== -1) {
        this.transactions.splice(index, 1)
        this.saveToLocalStorage()
      }
    },
    addCategory(category: Omit<Category, 'id'>): void {
      const newCategory: Category = {
        ...category,
        id: Date.now()
      }
      this.categories.push(newCategory)
      this.saveToLocalStorage()
    },
    deleteCategory(id: number): void {
      const index = this.categories.findIndex(c => c.id === id)
      if (index !== -1) {
        this.categories.splice(index, 1)
        this.saveToLocalStorage()
      }
    },
    setCurrency(currency: string): void {
      this.currency = currency
      this.saveToLocalStorage()
    },
    saveToLocalStorage(): void {
      const data = {
        transactions: this.transactions,
        categories: this.categories,
        currency: this.currency
      }
      localStorage.setItem('financeData', JSON.stringify(data))
    },
    loadFromStorage(): void {
      const data = localStorage.getItem('financeData')
      if (data) {
        const parsed = JSON.parse(data)
        this.transactions = parsed.transactions || []
        this.categories = parsed.categories || this.categories
        this.currency = parsed.currency || '$'
      }
    },
    clearAllData(): void {
      this.transactions = []
      this.categories = [
        { id: 1, name: 'Food', icon: 'mdi-food', color: '#FF5722' },
        { id: 2, name: 'Transport', icon: 'mdi-car', color: '#2196F3' },
        { id: 3, name: 'Entertainment', icon: 'mdi-movie', color: '#9C27B0' },
        { id: 4, name: 'Utilities', icon: 'mdi-home', color: '#607D8B' },
        { id: 5, name: 'Salary', icon: 'mdi-cash', color: '#4CAF50' },
        { id: 6, name: 'Other', icon: 'mdi-dots-horizontal', color: '#795548' }
      ]
      this.currency = '$'
      localStorage.removeItem('financeData')
    }
  }
})
