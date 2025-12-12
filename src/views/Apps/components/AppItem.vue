<script setup lang="ts">
interface Props {
  app: string
}

const props = defineProps<Props>()
</script>

<template>
  <li
    class="group flex items-center gap-3 px-3 py-2.5 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 transition-colors cursor-pointer"
  >
    <div
      class="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-125 transition-transform"
    ></div>
    <span
      class="text-sm text-zinc-300 group-hover:text-white transition-colors truncate max-w-[33ch]"
    >
      {{ props.app }}
    </span>
  </li>
</template>
