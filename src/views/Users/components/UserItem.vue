<script setup>
import { computed } from 'vue'

const props = defineProps({
  user: String,
  currentUser: String
})

const isCurrent = computed(() => props.user === props.currentUser)
</script>

<template>
  <li
    :class="[
      'group flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer',
      isCurrent ? 'bg-purple-600/70' : 'bg-zinc-800/50 hover:bg-zinc-800'
    ]"
  >
    <div
      class="w-8 h-8 bg-linear-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-xs group-hover:scale-110 transition-transform shrink-0"
    >
      {{ user.charAt(0).toUpperCase() }}
    </div>
    <span
      class="text-sm text-zinc-300 group-hover:text-white transition-colors truncate max-w-[33ch]"
    >
      {{ user }}
    </span>
  </li>
</template>
