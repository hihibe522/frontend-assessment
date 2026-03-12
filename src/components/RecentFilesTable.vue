<script setup lang="ts">
import { computed, ref } from 'vue'
import rawData from '@/assets/data.json'
import type { DashboardData, RecentFileItem } from '@/types/dashboard'
import { useAssetUrl } from '@/composables/useAssetUrl'
import { useSearch } from '@/composables/useSearch'
import MoreMenu from '@/components/MoreMenu.vue'
import SortIcon from '@/components/SortIcon.vue'
import SharedUsersAvatars from '@/components/SharedUsersAvatars.vue'

const { resolveAssetUrl } = useAssetUrl()
const { searchQuery } = useSearch()

const data = rawData as DashboardData

const filteredRecentFiles = computed(() => {
  if (!searchQuery.value.trim()) return data.recentFiles
  const q = searchQuery.value.trim().toLowerCase()
  return data.recentFiles.filter(f => f.name.toLowerCase().includes(q))
})

type SortKey = 'name' | 'size' | 'modifiedDate'
type SortDir = 'asc' | 'desc' | null

const sortKey = ref<SortKey | null>(null)
const sortDir = ref<SortDir>(null)

function toggleSort(key: SortKey) {
  if (sortKey.value !== key) {
    sortKey.value = key
    sortDir.value = 'asc'
  } else if (sortDir.value === 'asc') {
    sortDir.value = 'desc'
  } else {
    sortKey.value = null
    sortDir.value = null
  }
}

function parseSizeToBytes(size: string): number {
  const units: Record<string, number> = { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3 }
  const parts = size.trim().split(' ')
  return parseFloat(parts[0] ?? '0') * (units[parts[1] ?? ''] ?? 1)
}

const sortedRecentFiles = computed(() => {
  const list = [...filteredRecentFiles.value]
  if (!sortKey.value || !sortDir.value) return list

  return list.sort((a, b) => {
    let result = 0
    if (sortKey.value === 'name') result = a.name.localeCompare(b.name)
    else if (sortKey.value === 'size') result = parseSizeToBytes(a.size) - parseSizeToBytes(b.size)
    else if (sortKey.value === 'modifiedDate') result = new Date(a.modifiedDate).getTime() - new Date(b.modifiedDate).getTime()
    return sortDir.value === 'asc' ? result : -result
  })
})

const getFileIconBackgroundClass = (type: RecentFileItem['type']): string => {
  if (type === 'video') return 'bg-[#f2e7fb]'
  if (type === 'image') return 'bg-[#fdf1e6]'
  return 'bg-[#DFEAFC]'
}
</script>

<template>
  <section class="mt-[46px]">
    <h2 class="mb-[24px] text-[24px] font-medium leading-none tracking-[-0.03em] text-[#051f61]">Recent Files</h2>

    <div class="overflow-x-auto rounded-[20px] bg-white shadow-[0_2px_30px_rgba(0,0,0,0.06)]">
      <table class="w-full min-w-[960px] table-fixed border-collapse">
        <thead>
          <tr class="h-[63px] border-b border-[#edf0f5] text-left text-[14px] font-medium tracking-[-0.02em] text-[#667085]">
            <th class="cursor-pointer select-none pl-[24px]" @click="toggleSort('name')">
              <div class="flex items-center gap-2">
                <span>Name</span>
                <SortIcon :direction="sortKey === 'name' ? sortDir : null" />
              </div>
            </th>
            <th class="w-[23%]">
              <div class="flex items-center gap-2">
                <span>Shared Users</span>
              </div>
            </th>
            <th class="w-[16%] cursor-pointer select-none" @click="toggleSort('size')">
              <div class="flex items-center gap-2">
                <span>File Size</span>
                <SortIcon :direction="sortKey === 'size' ? sortDir : null" />
              </div>
            </th>
            <th class="w-[18%] cursor-pointer select-none" @click="toggleSort('modifiedDate')">
              <div class="flex items-center gap-2">
                <span>Last Modified</span>
                <SortIcon :direction="sortKey === 'modifiedDate' ? sortDir : null" />
              </div>
            </th>
            <th class="w-[44px] pr-[18px]" />
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(file, rowIndex) in sortedRecentFiles"
            :key="file.id"
            class="h-[71px] border-b border-[#edf0f5] last:border-b-0"
            :class="rowIndex % 2 === 1 ? 'bg-[#f4f5f8]' : 'bg-white'"
          >
            <td class="pl-[24px]">
              <div class="flex items-center gap-[12px]">
                <div
                  class="relative h-[40px] w-[40px] shrink-0 overflow-hidden rounded-[7px] p-[10px]"
                  :class="getFileIconBackgroundClass(file.type)"
                >
                  <img :src="resolveAssetUrl(file.icon)" :alt="file.type" />
                </div>
                <span class="text-[14px] font-medium tracking-[-0.02em] text-[#0061ff]">{{ file.name }}</span>
              </div>
            </td>

            <td>
              <SharedUsersAvatars :users="file.sharedUsers" :extra-count="file.sharedUsersCount" />
            </td>

            <td class="text-[14px] font-normal text-[#071e24]">{{ file.size }}</td>
            <td class="text-[14px] font-normal text-[#071e24]">{{ file.modifiedDate }}</td>
            <td class="pr-[18px]">
              <MoreMenu size="sm" />
            </td>
          </tr>
        </tbody>
      </table>
      <p v-if="sortedRecentFiles.length === 0" class="py-4 pl-[24px] text-[14px] text-[#757897]">
        No files match "{{ searchQuery }}"
      </p>
    </div>
  </section>
</template>
