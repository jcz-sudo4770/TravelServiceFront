<template>
  <div class="tab-bar-layout">
    <slot />
    <van-tabbar v-model="activeTab" @change="onTabChange">
      <van-tabbar-item icon="home-o">首页</van-tabbar-item>
      <van-tabbar-item icon="chat-o">对话</van-tabbar-item>
      <van-tabbar-item icon="user-o">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const activeTab = ref(0)

const routeToTabIndex = {
  '/home': 0,
  '/chat': 1,
  '/my': 2
}

watch(() => route.path, (newPath) => {
  activeTab.value = routeToTabIndex[newPath] ?? 0
}, { immediate: true })

const onTabChange = (index) => {
  const routes = ['/home', '/chat', '/my']
  router.push(routes[index])
}
</script>

<style scoped>
.tab-bar-layout {
  min-height: 100vh;
  background-color: #f7f8fa;
  padding-bottom: 50px;
}
</style>
