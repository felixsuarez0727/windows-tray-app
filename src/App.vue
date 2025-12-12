<script setup lang="ts">
import { ref, onMounted } from "vue";
import Header from "./components/Header.vue";
import HomeView from "./views/Home/Home.vue";
import AppsView from "./views/Apps/Apps.vue";
import UsersView from "./views/Users/Users.vue";

type View = "home" | "apps" | "users";

const currentView = ref<View>("home");
const apps = ref<string[]>([]);
const users = ref<string[]>([]);

onMounted(async () => {
  apps.value = await window.electronAPI.getApps();
  users.value = await window.electronAPI.getUsers();
});

const navigateTo = (view: View) => {
  currentView.value = view;
};
</script>

<template>
  <div class="w-80 h-96 bg-zinc-900 text-white overflow-hidden flex flex-col">
    <Header
      :view="currentView"
      :show-back="currentView !== 'home'"
      @back="navigateTo('home')"
    />

    <HomeView v-if="currentView === 'home'" @navigate="navigateTo" />
    <AppsView v-else-if="currentView === 'apps'" :apps="apps" />
    <UsersView v-else-if="currentView === 'users'" :users="users" />
  </div>
</template>
