<script setup lang="ts">
interface Props {
  label: string
  icon: string
  view: 'home' | 'apps' | 'users'
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'navigate', view: 'home' | 'apps' | 'users'): void
}>()

function handleClick() {
  emit('navigate', props.view)
}
</script>

<template>
  <button
    @click="handleClick"
    class="cursor-pointer w-full bg-linear-to-r from-blue-500 to-blue-600 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
  >
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path :d="props.icon" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
    </svg>
    {{ props.label }}
  </button>
</template>
