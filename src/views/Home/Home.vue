<script setup lang="ts">
import HomeItem from './components/HomeItem.vue'

type View = 'home' | 'apps' | 'users'

const emit = defineEmits<{
  (e: 'navigate', view: View): void
}>()

interface Button {
  label: string
  view: View
  icon: string
}

const buttons: Button[] = [
  { 
    label: 'Apps', 
    view: 'apps', 
    icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z'
  },
  { 
    label: 'Users', 
    view: 'users', 
    icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
  }
]
</script>

<template>
  <div class="flex flex-col h-full p-4 space-y-3">
    <HomeItem 
      v-for="b in buttons" 
      :key="b.view"
      v-bind="b"
      @navigate="emit('navigate', $event)"
    />
  </div>
</template>
