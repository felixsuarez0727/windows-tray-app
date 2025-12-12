<script setup lang="ts">
import { ref, onMounted } from 'vue'
import UserItem from './components/UserItem.vue'

interface Props {
  users: string[]
}

const props = defineProps<Props>()

const currentUser = ref('')

onMounted(async () => {
  currentUser.value = await window.electronAPI.getCurrentUser()
})
</script>

<template>
  <div class="flex-1 overflow-y-auto custom-scrollbar">
    <div class="p-4">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg font-semibold text-white flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
          Users
        </h2>
        <span class="text-xs bg-purple-500/20 text-purple-400 px-2.5 py-1 rounded-full font-medium">
          {{ props.users.length }}
        </span>
      </div>

      <ul class="space-y-2">
        <UserItem 
          v-for="user in props.users" 
          :key="user" 
          :user="user"
          :current-user="currentUser" 
        />
      </ul>
    </div>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgb(63 63 70 / 0.5);
  border-radius: 3px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgb(63 63 70 / 0.7);
}
</style>
