<script setup lang="ts">
import { ref } from 'vue'
import Sidebar from '@/components/Sidebar.vue'
import AppHeader from '@/components/AppHeader.vue'
import ContentSection from '@/components/ContentSection.vue'

const activeNavId = ref('home')
const isSidebarOpen = ref(false)
</script>

<template>
  <div class="flex h-screen overflow-hidden bg-[#FDFDFD] text-[#101828]">
    <Sidebar
      :active-nav-id="activeNavId"
      :is-open="isSidebarOpen"
      @update:active-nav-id="activeNavId = $event"
      @close="isSidebarOpen = false"
    />

    <main class="flex-1 overflow-y-auto px-5 py-6 lg:px-0 lg:pb-[35px] lg:pl-[68px] lg:pr-[63px] lg:pt-[36px]">
      <AppHeader @open-sidebar="isSidebarOpen = true" />
      <ContentSection />
    </main>
  </div>
</template>
