<script setup lang="ts">
type View = 'home' | 'apps' | 'users'

interface Props {
  view: View
  showBack?: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  back: []
}>()
</script>

<template>
  <div class="bg-linear-to-r from-blue-600 to-purple-600 h-12 flex items-center px-4">
    <!-- Home header -->
    <div v-if="!showBack" class="w-full flex justify-center">
      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    </div>
    
    <!-- Back button -->
    <button 
      v-else
      @click="emit('back')"
      class="cursor-pointer flex items-center gap-2 text-white hover:bg-white/10 px-3 py-1.5 rounded-md transition-colors">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      <span class="font-medium">Back</span>
    </button>
  </div>
</template>