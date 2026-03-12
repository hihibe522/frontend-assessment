<script setup lang="ts">
import rawData from '@/assets/data.json'
import type { DashboardData } from '@/types/dashboard'
import { useAssetUrl } from '@/composables/useAssetUrl'
import { useSearch } from '@/composables/useSearch'

const { resolveAssetUrl } = useAssetUrl()
const { searchQuery } = useSearch()

const data = rawData as DashboardData
const user = data.user

const searchIconUrl = resolveAssetUrl('assets/icons/icon-search.svg')
const notificationIconUrl = resolveAssetUrl('assets/icons/icon-notification.svg')
const settingsIconUrl = resolveAssetUrl('assets/icons/icon-settings.svg')

const emit = defineEmits<{
  'open-sidebar': []
}>()
</script>

<template>
  <header class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
    <div class="flex items-center justify-between lg:block">
      <div>
        <h1 class="text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-[#051f61]">
          My Cloud
        </h1>
        <p class="mt-[8px] text-[20px] font-semibold leading-none tracking-[-0.02em] text-[#757897]">
          Welcome, {{ user.name }}! 👋
        </p>
      </div>
      <button
        type="button"
        class="flex h-[40px] w-[40px] flex-shrink-0 flex-col items-center justify-center gap-[5px] rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.08)] lg:hidden"
        aria-label="Open menu"
        @click="emit('open-sidebar')"
      >
        <span class="h-[2px] w-[20px] rounded-full bg-[#051f61]" />
        <span class="h-[2px] w-[20px] rounded-full bg-[#051f61]" />
        <span class="h-[2px] w-[20px] rounded-full bg-[#051f61]" />
      </button>
    </div>

    <div class="flex items-center gap-[12px] self-start lg:self-auto">
      <label
        class="flex h-[40px] w-full max-w-[336px] items-center gap-[16px] rounded-[8px] bg-white px-[16px] shadow-[0_2px_100px_rgba(0,0,0,0.1)] lg:w-[336px]"
      >
        <span class="sr-only">Search</span>
        <img :src="searchIconUrl" alt="" aria-hidden="true" class="h-[24px] w-[24px] flex-shrink-0 opacity-70" />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search anything here"
          class="w-full bg-transparent text-[14px] font-normal text-[#51608a] outline-none placeholder:text-[#a4abc1]"
        />
      </label>

      <button
        class="relative grid h-[40px] w-[40px] flex-shrink-0 place-items-center overflow-hidden rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
        type="button"
      >
        <img :src="notificationIconUrl" alt="notification" class="h-[40px] w-[40px]" />
      </button>

      <button
        class="grid h-[40px] w-[40px] flex-shrink-0 place-items-center overflow-hidden rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
        type="button"
      >
        <img :src="settingsIconUrl" alt="settings" class="h-[40px] w-[40px]" />
      </button>

      <img
        :src="resolveAssetUrl(user.avatar)"
        :alt="user.name"
        class="h-[40px] w-[40px] flex-shrink-0 rounded-[8px] border border-[#edf1fb] object-cover"
      />
    </div>
  </header>
</template>
