<script setup lang="ts">
import { computed } from 'vue'
import type { SharedUser } from '@/types/dashboard'
import { useAssetUrl } from '@/composables/useAssetUrl'

const props = defineProps<{
  users: SharedUser[]
  extraCount?: number
  max?: number
}>()

const { resolveAssetUrl } = useAssetUrl()

const limit = computed(() => props.max ?? 4)
const visible = computed(() => props.users.slice(0, limit.value))
const overflowCount = computed(() => {
  if ((props.extraCount ?? 0) > 0) return props.extraCount!
  return Math.max(props.users.length - limit.value, 0)
})
</script>

<template>
  <div class="flex items-center">
    <img
      v-for="(user, index) in visible"
      :key="`${user.name}-${index}`"
      :src="resolveAssetUrl(user.avatar)"
      :alt="user.name"
      class="-ml-[10px] h-[36px] w-[36px] rounded-[10px] border-2 border-white object-cover first:ml-0"
    />
    <span
      v-if="overflowCount > 0"
      class="-ml-[10px] inline-flex h-[36px] min-w-[36px] items-center justify-center rounded-[10px] border-2 border-white bg-[#ebf2ff] px-[6px] text-[13px] font-semibold tracking-[-0.015em] text-[#0061ff]"
    >
      +{{ overflowCount }}
    </span>
  </div>
</template>
