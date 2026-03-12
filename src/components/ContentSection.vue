<script setup lang="ts">
import { computed } from 'vue'
import rawData from '@/assets/data.json'
import type { DashboardData } from '@/types/dashboard'
import { useAssetUrl } from '@/composables/useAssetUrl'
import { useSearch } from '@/composables/useSearch'
import FolderCard from '@/components/FolderCard.vue'
import RecentFilesTable from '@/components/RecentFilesTable.vue'

const { resolveAssetUrl } = useAssetUrl()
const { searchQuery } = useSearch()

const data = rawData as DashboardData

const filteredFolders = computed(() => {
  if (!searchQuery.value.trim()) return data.folders.slice(0, 6)
  const q = searchQuery.value.trim().toLowerCase()
  return data.folders.filter(f => f.name.toLowerCase().includes(q))
})

const folderIconUrl = resolveAssetUrl('assets/icons/icon-folder.svg')
</script>

<template>
  <section class="mt-[34px]">
    <div class="mb-[24px] flex items-center justify-between">
      <h2 class="text-[24px] font-medium leading-none tracking-[-0.03em] text-[#051f61]">All files</h2>
      <button
        type="button"
        class="h-[40px] w-[141px] rounded-[8px] bg-[#ebf2ff] text-[14px] font-bold tracking-[-0.02em] text-[#0061ff]"
      >
        + Add new
      </button>
    </div>

    <div class="grid gap-x-[24px] gap-y-[24px] md:grid-cols-2 xl:grid-cols-3">
      <FolderCard
        v-for="folder in filteredFolders"
        :key="folder.id"
        :folder="folder"
        :folder-icon-url="folderIconUrl"
      />
    </div>
    <p v-if="filteredFolders.length === 0" class="py-4 text-[14px] text-[#757897]">
      No folders match "{{ searchQuery }}"
    </p>
  </section>

  <RecentFilesTable />
</template>
