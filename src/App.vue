<template>
  <v-app class="app-background">
    <!-- Navigation Drawer -->
    <v-navigation-drawer v-model="drawer" app class="nav-drawer">
      <div class="logo-section pa-4">
        <div class="d-flex align-center">
          <v-avatar color="primary" size="48" class="mr-3 logo-avatar">
            <v-icon icon="mdi-wallet" size="28"></v-icon>
          </v-avatar>
          <div>
            <div class="text-h6 font-weight-bold">FinanceApp</div>
            <div class="text-caption text-medium-emphasis">Smart Tracker</div>
          </div>
        </div>
      </div>
      <v-divider class="mx-4"></v-divider>
      <v-list nav class="pa-3">
        <v-list-item
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          :prepend-icon="item.icon"
          :title="item.title"
          rounded="xl"
          class="mb-1 nav-item"
          color="primary"
        ></v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- App Bar -->
    <v-app-bar app flat class="app-bar">
      <v-app-bar-nav-icon @click="drawer = !drawer" class="nav-icon"></v-app-bar-nav-icon>
      <v-toolbar-title class="text-h5 font-weight-bold">{{ currentPageTitle }}</v-toolbar-title>
      <v-spacer></v-spacer>
    </v-app-bar>

    <!-- Main Content -->
    <v-main class="main-content">
      <router-view />
    </v-main>
  </v-app>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

interface NavItem {
  title: string
  icon: string
  path: string
}

export default defineComponent({
  name: 'App',
  data() {
    return {
      drawer: true,
      navItems: [
        { title: 'Dashboard', icon: 'mdi-home', path: '/' },
        { title: 'History', icon: 'mdi-history', path: '/history' },
        { title: 'Analytics', icon: 'mdi-chart-bar', path: '/analytics' },
        { title: 'Settings', icon: 'mdi-cog', path: '/settings' }
      ] as NavItem[]
    }
  },
  computed: {
    currentPageTitle(): string {
      const route = this.$route
      const item = this.navItems.find((i: NavItem) => i.path === route.path)
      return item ? item.title : 'My Finances'
    }
  }
})
</script>

<style>
html {
  overflow-y: auto !important;
}

.app-background {
  background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%) !important;
}

.nav-drawer {
  background: rgba(30, 41, 59, 0.95) !important;
  backdrop-filter: blur(10px);
  border-right: 1px solid rgba(255, 255, 255, 0.05) !important;
}

.logo-avatar {
  background: linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%) !important;
}

.nav-item:hover {
  background: rgba(139, 92, 246, 0.1) !important;
}

.app-bar {
  background: rgba(15, 23, 42, 0.8) !important;
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important;
}

.add-btn {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(6, 182, 212, 0.2) 100%) !important;
}

.main-content {
  background: transparent !important;
}
</style>
