<script setup lang="ts">
import type { FolderItem } from '@/types/dashboard'
import MoreMenu from '@/components/MoreMenu.vue'
import SharedUsersAvatars from '@/components/SharedUsersAvatars.vue'

const props = defineProps<{
  folder: FolderItem
  folderIconUrl: string
}>()

const formatCount = (value: number): string => value.toLocaleString('en-US')
</script>

<template>
  <article class="h-[196px] rounded-[20px] bg-white px-[33px] pb-[30px] pt-[29px] shadow-[0_2px_30px_rgba(0,0,0,0.06)]">
    <div class="flex items-start justify-between">
      <div class="flex items-start gap-[12px]">
        <div class="h-[40px] w-[40px] rounded-[8px] bg-[#ebf2ff] p-[10px]">
          <img :src="props.folderIconUrl" :alt="props.folder.name" class="h-full w-full" />
        </div>

        <div>
          <h3 class="mt-[1px] text-[16px] font-medium leading-none tracking-[-0.02em] text-[#101828]">
            {{ props.folder.name }}
          </h3>
          <p class="mt-[6px] text-[14px] font-medium leading-none tracking-[-0.015em] text-[#667085]">
            {{ props.folder.modifiedDate }}
          </p>
        </div>
      </div>

      <MoreMenu />
    </div>

    <div class="mt-[31px] flex items-end gap-[28px]">
      <div class="flex-1">
        <span class="text-[14px] font-medium tracking-[-0.015em] text-[#667085]">Shared Users</span>
        <div class="mt-[10px]">
          <SharedUsersAvatars :users="props.folder.sharedUsers" :extra-count="props.folder.sharedUsersCount" />
        </div>
      </div>

      <div>
        <span class="text-[14px] font-medium tracking-[-0.015em] text-[#667085]">Inside Files</span>
        <div class="mt-[10px]">
          <span class="inline-flex h-[36px] min-w-[78px] items-center justify-center rounded-[10px] bg-[#ebf2ff] px-[10px] text-[13px] font-semibold tracking-[-0.015em] text-[#0061ff]">
            {{ formatCount(props.folder.insideFiles) }}
          </span>
        </div>
      </div>
    </div>
  </article>
</template>
