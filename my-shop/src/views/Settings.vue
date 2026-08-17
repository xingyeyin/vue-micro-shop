<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import { showToast, showConfirmDialog } from 'vant'

const router = useRouter()
const userStore = useUserStore()

const notifications = ref(true)
const sound = ref(true)
const vibration = ref(false)

const menuItems = [
  { name: '账号安全', icon: 'shield-o' },
  { name: '隐私设置', icon: 'lock' },
  { name: '消息通知', icon: 'bell-o' },
  { name: '帮助中心', icon: 'help-o' },
  { name: '关于我们', icon: 'info-o' }
]

const handleLogout = async () => {
  try {
    await showConfirmDialog({ message: '确定退出登录？' })
    userStore.logout()
    showToast('已退出登录')
    router.push('/')
  } catch (e) {}
}

const handleMenuClick = (name) => {
  showToast(`${name}功能开发中`)
}

const goBack = () => {
  router.back()
}
</script>

<template>
  <div class="settings-page">
    <van-nav-bar title="设置" left-arrow @click-left="goBack" />

    <van-cell-group inset class="menu-group">
      <van-cell title="消息通知" is-link>
        <template #right-icon>
          <van-switch v-model="notifications" active-color="#667eea" />
        </template>
      </van-cell>
      <van-cell title="声音提示" is-link>
        <template #right-icon>
          <van-switch v-model="sound" active-color="#667eea" />
        </template>
      </van-cell>
      <van-cell title="震动反馈" is-link>
        <template #right-icon>
          <van-switch v-model="vibration" active-color="#667eea" />
        </template>
      </van-cell>
    </van-cell-group>

    <van-cell-group inset class="menu-group">
      <van-cell 
        v-for="item in menuItems" 
        :key="item.name" 
        :title="item.name" 
        is-link 
        @click="handleMenuClick(item.name)"
      >
        <template #icon>
          <van-icon :name="item.icon" size="18" />
        </template>
      </van-cell>
    </van-cell-group>

    <van-cell-group inset class="menu-group">
      <van-cell 
        title="退出登录" 
        is-link 
        @click="handleLogout" 
        class="logout-item"
      />
    </van-cell-group>
  </div>
</template>

<style scoped>
.settings-page {
  min-height: 100vh;
  background: #f7f8fa;
  padding-bottom: 80px;
}

.menu-group {
  margin-top: 15px;
  border-radius: 12px;
}

.logout-item {
  color: #ff6b6b;
}
</style>