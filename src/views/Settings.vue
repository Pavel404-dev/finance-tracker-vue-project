<template>
  <v-container>
    <h1 class="text-h4 mb-6">Settings</h1>

    <!-- Currency Settings -->
    <v-card class="mb-4">
      <v-card-title>
        <v-icon icon="mdi-currency-usd" class="mr-2"></v-icon>
        Currency
      </v-card-title>
      <v-card-text>
        <v-select
            v-model="selectedCurrency"
            :items="currencies"
            item-title="name"
            item-value="symbol"
            label="Select currency"
            @update:model-value="updateCurrency"
        ></v-select>
      </v-card-text>
    </v-card>

    <!-- Categories Management -->
    <v-card class="mb-4">
      <v-card-title class="d-flex align-center">
        <v-icon icon="mdi-tag-multiple" class="mr-2"></v-icon>
        Categories
        <v-spacer></v-spacer>
        <v-btn
            color="primary"
            size="small"
            prepend-icon="mdi-plus"
            @click="showAddCategory = true"
        >
          Add
        </v-btn>
      </v-card-title>
      <v-card-text>
        <v-list>
          <v-list-item
              v-for="category in financeStore.categories"
              :key="category.id"
          >
            <template v-slot:prepend>
              <v-avatar :color="category.color" size="32">
                <v-icon :icon="category.icon" size="small" color="white"></v-icon>
              </v-avatar>
            </template>
            <v-list-item-title>{{ category.name }}</v-list-item-title>
            <template v-slot:append>
              <v-btn
                  icon="mdi-delete"
                  variant="text"
                  size="small"
                  color="error"
                  @click="deleteCategory(category.id)"
              ></v-btn>
            </template>
          </v-list-item>
        </v-list>
      </v-card-text>
    </v-card>

    <!-- Data Management -->
    <v-card>
      <v-card-title>
        <v-icon icon="mdi-database" class="mr-2"></v-icon>
        Data Management
      </v-card-title>
      <v-card-text>
        <v-btn
            color="error"
            variant="outlined"
            prepend-icon="mdi-delete-forever"
            @click="showClearConfirm = true"
        >
          Clear All Data
        </v-btn>
      </v-card-text>
    </v-card>

    <!-- Add Category Modal -->
    <AppModal
        v-model="showAddCategory"
        title="Add Category"
        icon="mdi-tag-plus"
        confirm-text="Add"
        @confirm="addCategory"
    >
      <v-text-field
          v-model="newCategory.name"
          label="Name"
          required
      ></v-text-field>
      <v-select
          v-model="newCategory.icon"
          :items="availableIcons"
          label="Icon"
      >
        <template v-slot:item="{ item, props }">
          <v-list-item v-bind="props">
            <template v-slot:prepend>
              <v-icon :icon="item.value"></v-icon>
            </template>
          </v-list-item>
        </template>
      </v-select>
      <v-text-field
          v-model="newCategory.color"
          label="Color"
          type="color"
      ></v-text-field>
    </AppModal>

    <!-- Clear Data Confirm Modal -->
    <AppModal
        v-model="showClearConfirm"
        title="Confirmation"
        icon="mdi-alert"
        confirm-text="Delete"
        @confirm="clearAllData"
    >
      <p>Are you sure you want to delete all data? This action cannot be undone.</p>
    </AppModal>
  </v-container>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { mapStores } from 'pinia'
import { useFinanceStore } from '@/stores/finance'
import AppModal from '@/components/AppModal.vue'

export default defineComponent({
  name: 'SettingsView',
  components: {
    AppModal
  },
  data() {
    return {
      selectedCurrency: '$',
      showAddCategory: false,
      showClearConfirm: false,
      newCategory: {
        name: '',
        icon: 'mdi-tag',
        color: '#6200EE'
      },
      currencies: [
        { name: 'US Dollar ($)', symbol: '$' },
        { name: 'Euro (€)', symbol: '€' },
        { name: 'British Pound (£)', symbol: '£' },
        { name: 'Japanese Yen (¥)', symbol: '¥' }
      ],
      availableIcons: [
        'mdi-food',
        'mdi-car',
        'mdi-movie',
        'mdi-home',
        'mdi-cash',
        'mdi-shopping',
        'mdi-medical-bag',
        'mdi-school',
        'mdi-airplane',
        'mdi-gift',
        'mdi-gamepad-variant',
        'mdi-dumbbell',
        'mdi-paw',
        'mdi-phone',
        'mdi-tag'
      ]
    }
  },
  computed: {
    ...mapStores(useFinanceStore)
  },
  methods: {
    updateCurrency(currency) {
      this.financeStore.setCurrency(currency)
    },
    addCategory() {
      if (!this.newCategory.name) return
      this.financeStore.addCategory({ ...this.newCategory })
      this.showAddCategory = false
      this.newCategory = {
        name: '',
        icon: 'mdi-tag',
        color: '#6200EE'
      }
    },
    deleteCategory(id) {
      this.financeStore.deleteCategory(id)
    },
    clearAllData() {
      this.financeStore.clearAllData()
      this.showClearConfirm = false
    }
  },
  mounted() {
    this.financeStore.loadFromStorage()
    this.selectedCurrency = this.financeStore.currency
  }
})
</script>
