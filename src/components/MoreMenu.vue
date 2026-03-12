<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { resolveAssetUrl } from '@/composables/useAssetUrl'

const props = withDefaults(defineProps<{
  size?: 'sm' | 'md'
}>(), {
  size: 'md',
})

const moreIconUrl = resolveAssetUrl('assets/icons/icon-more.svg')
const isOpen = ref(false)
const isPositioned = ref(false)
const buttonRef = ref<HTMLButtonElement | null>(null)
const menuRef = ref<HTMLDivElement | null>(null)
const menuStyle = ref<{ top?: string; bottom?: string; left?: string; right?: string }>({})

const iconClass = computed(() => props.size === 'sm' ? 'h-[14px] w-[3px]' : 'h-6 w-6')

const GAP = 4

async function openMenu() {
  if (isOpen.value) {
    isOpen.value = false
    return
  }

  isOpen.value = true
  isPositioned.value = false

  await nextTick()

  if (!buttonRef.value || !menuRef.value) return

  const buttonRect = buttonRef.value.getBoundingClientRect()
  const menuHeight = menuRef.value.offsetHeight
  const menuWidth = menuRef.value.offsetWidth
  const spaceBelow = window.innerHeight - buttonRect.bottom
  const spaceRight = window.innerWidth - buttonRect.left

  menuStyle.value = {
    ...(spaceBelow >= menuHeight + GAP
      ? { top: `${buttonRect.bottom + GAP}px` }
      : { bottom: `${window.innerHeight - buttonRect.top + GAP}px` }),
    ...(spaceRight >= menuWidth
      ? { left: `${buttonRect.left}px` }
      : { right: `${window.innerWidth - buttonRect.right}px` }),
  }
  isPositioned.value = true
}
</script>

<template>
  <div class="relative">
    <button ref="buttonRef" type="button" class="cursor-pointer p-2 -m-2 flex items-center justify-center" @click.stop="openMenu">
      <img :src="moreIconUrl" alt="more" :class="iconClass" class="object-contain" />
    </button>

    <Teleport to="body">
      <div v-if="isOpen" class="fixed inset-0 z-10" @click="isOpen = false" />
      <div
        v-if="isOpen"
        ref="menuRef"
        class="fixed z-20 min-w-[160px] rounded-[12px] bg-white py-[8px] shadow-[0_4px_20px_rgba(0,0,0,0.12)]"
        :style="{ ...menuStyle, visibility: isPositioned ? 'visible' : 'hidden' }"
      >
        <div
          v-for="item in ['Open', 'Rename', 'Share', 'Download']"
          :key="item"
          class="px-[16px] py-[10px] text-[14px] font-medium text-[#344054] hover:bg-[#f4f5f8] cursor-pointer"
          @click="isOpen = false"
        >
          {{ item }}
        </div>
        <div class="border-t border-[#edf0f5] my-[4px]" />
        <div
          class="px-[16px] py-[10px] text-[14px] font-medium text-[#d92d20] hover:bg-[#f4f5f8] cursor-pointer"
          @click="isOpen = false"
        >
          Delete
        </div>
      </div>
    </Teleport>
  </div>
</template>
