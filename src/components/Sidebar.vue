<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import rawData from '@/assets/data.json'
import logoUrl from '@/assets/logo.svg'
import activeIndicatorUrl from '@/assets/icons/logo-dropbox.svg'
import type { StorageInfo, DashboardData } from '@/types/dashboard'
import { useAssetUrl } from '@/composables/useAssetUrl'

const { resolveAssetUrl } = useAssetUrl()

interface SidebarProps {
  activeNavId: string
  isOpen?: boolean
}

const props = defineProps<SidebarProps>()

const emit = defineEmits<{
  'update:activeNavId': [id: string]
  'close': []
}>()

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.isOpen) emit('close')
}

function selectNav(id: string) {
  emit('update:activeNavId', id)
  emit('close')
}

const data = rawData as DashboardData
const navigationOrder = ['home', 'my-files', 'starred', 'file-requests', 'shared', 'deleted']
const orderMap = new Map<string, number>(navigationOrder.map((id, index) => [id, index]))

const navigation = computed(() =>
  [...data.navigation].sort(
    (a, b) => (orderMap.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (orderMap.get(b.id) ?? Number.MAX_SAFE_INTEGER),
  ),
)

const storage = data.storage

const getStoragePercentage = (s: StorageInfo): number => {
  if (s.total <= 0) return 0
  return Math.max(0, Math.min(100, (s.used / s.total) * 100))
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Transition name="fade">
    <div
      v-if="props.isOpen"
      class="fixed inset-0 z-40 bg-black/40 lg:hidden"
      @click="emit('close')"
    />
  </Transition>

  <aside
    class="fixed inset-y-0 left-0 z-50 flex w-[262px] flex-col bg-[#fff] px-[38px] pb-[35px] pt-[43px] shadow-[2px_0_30px_rgba(0,0,0,0.06)] transition-transform duration-300 lg:static lg:h-full lg:translate-x-0 overflow-x-hidden overflow-y-auto"
    :class="props.isOpen ? 'translate-x-0' : '-translate-x-full'"
  >
    <div class="flex items-center gap-[10px]">
      <img :src="logoUrl" alt="Dropbox" class="h-[22px] w-auto" />
      <span class="text-[24px]  font-bold leading-none tracking-[-0.05em] text-[#111111]">Dropbox</span>
    </div>

    <nav class="mt-[84px] flex flex-col gap-[56px]">
      <button
        v-for="item in navigation"
        :key="item.id"
        type="button"
        class="group relative flex h-6 items-center gap-5 whitespace-nowrap text-left cursor-pointer"
        :class="props.activeNavId === item.id ? 'text-[#051f61]' : 'text-[#757897]'"
        @click="selectNav(item.id)"
      >
        <img
          v-if="props.activeNavId === item.id"
          :src="activeIndicatorUrl"
          aria-hidden="true"
          class="absolute -left-[38px] top-1/2 -translate-y-1/2"
        />
        <img
          :src="resolveAssetUrl(item.icon)"
          :alt="item.label"
          class="h-[20px] w-[20px]"
          :class="props.activeNavId === item.id ? '[filter:brightness(0)_saturate(100%)_invert(28%)_sepia(88%)_saturate(2312%)_hue-rotate(213deg)_brightness(102%)_contrast(102%)]' : 'opacity-80'"
        />
        <span class="text-[20px] font-semibold leading-none tracking-[-0.02em]">
          {{ item.label }}
        </span>
      </button>
    </nav>

    <section class="mt-[140px] w-[182px] self-center rounded-[20px] bg-white p-[24px] shadow-[0_2px_30px_rgba(0,0,0,0.06)]">
      <div class=" mb-[16px] flex h-[99px] w-[97px] items-center justify-center ">
        <img src="@/assets/Rectangle 28.png" alt="" aria-hidden="true" class="w-full h-full object-contain" />
      </div>

      <p class="text-[16px] font-semibold tracking-[-0.02em] text-[#051f61]">{{ storage.percentage }}% In-use</p>

      <div class="mt-[9px] h-[6px] w-full rounded-full bg-[#dce7fb]">
        <div class="h-[6px] rounded-full bg-[#051f61]" :style="{ width: `${getStoragePercentage(storage)}%` }" />
      </div>

      <div class="mt-[8px] flex items-center justify-between text-[12px] font-normal">
        <span class="text-[#051f61]">{{ storage.used }}{{ storage.unit }}</span>
        <span class="text-[#757897]">{{ storage.total }}{{ storage.unit }}</span>
      </div>

      <button
        type="button"
        class="mt-[16px] h-[40px] w-full rounded-[8px] bg-[#0061ff] text-[14px] font-bold leading-none tracking-[-0.02em] text-white"
      >
        Upgrade
      </button>
    </section>
  </aside>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
