<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '../store/user'
import { ArrowDown } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const activeMenu = ref('')
const isCollapsed = ref(false)

const menuItems = [
  { name: 'home', label: '首页', icon: '🏠' },
  { name: 'category', label: '分类管理', icon: '📂' },
  { name: 'product', label: '商品管理', icon: '🛍️' },
  { name: 'order', label: '订单管理', icon: '📦' },
  { name: 'review', label: '评价管理', icon: '⭐' },
  { name: 'aftersale', label: '售后管理', icon: '🔄' },
  { name: 'service', label: '客服工作台', icon: '💬' },
  { name: 'report', label: '数据报表', icon: '📊' },
  { name: 'profile', label: '个人中心', icon: '👤' }
]

const handleMenuClick = (name) => {
  activeMenu.value = name
  router.push(`/${name}`)
}

const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}

const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value
}

const currentPath = route.path.replace('/', '')
const parentPath = currentPath.split('-')[0]
activeMenu.value = parentPath || 'home'
</script>

<template>
  <el-container class="layout-container">
    <el-aside :width="isCollapsed ? '70px' : '220px'" class="aside">
      <div class="logo">
        <div class="logo-icon">
          <svg viewBox="0 0 24 24" width="32" height="32">
            <path fill="#667eea" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <span v-if="!isCollapsed" class="logo-text">管理系统</span>
      </div>
      
      <div class="collapse-btn" @click="toggleSidebar">
        {{ isCollapsed ? '▶' : '◀' }}
      </div>
      
      <el-menu 
        mode="vertical" 
        :default-active="activeMenu" 
        :collapse="isCollapsed"
        class="menu"
      >
        <el-menu-item 
          v-for="item in menuItems" 
          :key="item.name"
          :index="item.name"
          @click="handleMenuClick(item.name)"
        >
          <span class="menu-icon">{{ item.icon }}</span>
          <span v-if="!isCollapsed">{{ item.label }}</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    
    <el-container>
      <el-header class="header">
        <div class="header-left">
          <span class="page-title">{{ menuItems.find(m => m.name === activeMenu)?.label || '首页' }}</span>
        </div>
        <div class="header-right">
          <el-dropdown>
            <div class="avatar-wrapper">
              <img :src="userStore.userInfo.avatar" alt="" class="avatar" />
              <div class="user-info">
                <span class="username">{{ userStore.userInfo.username }}</span>
                <span class="user-role">管理员</span>
              </div>
              <el-icon class="arrow-icon"><ArrowDown /></el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click.native="router.push('/profile')">
                  <span>👤 个人中心</span>
                </el-dropdown-item>
                <el-dropdown-item divided @click.native="handleLogout">
                  <span>🚪 退出登录</span>
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      
      <el-main class="main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.layout-container {
  height: 100vh;
}

.aside {
  background: linear-gradient(180deg, #2f4050 0%, #1f2d3d 100%);
  transition: width 0.3s ease;
  overflow: hidden;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-text {
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  white-space: nowrap;
}

.collapse-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  color: #667eea;
  cursor: pointer;
  transition: background 0.3s;
}

.collapse-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.menu {
  border-right: none;
  background: transparent;
}

.menu :deep(.el-menu-item) {
  color: rgba(255, 255, 255, 0.7);
  height: 55px;
  line-height: 55px;
  margin: 5px 10px;
  border-radius: 10px;
  padding: 0 15px !important;
}

.menu :deep(.el-menu-item:hover) {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.menu :deep(.el-menu-item.is-active) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
}

.menu-icon {
  font-size: 18px;
  margin-right: 10px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 25px;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.header-left {
  display: flex;
  align-items: center;
}

.page-title {
  font-size: 18px;
  font-weight: 700;
  color: #333;
}

.header-right {
  display: flex;
  align-items: center;
}

.avatar-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  padding: 5px 10px;
  border-radius: 10px;
  transition: background 0.3s;
}

.avatar-wrapper:hover {
  background: #f8f9fa;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  object-fit: cover;
}

.user-info {
  display: flex;
  flex-direction: column;
}

.username {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.user-role {
  font-size: 11px;
  color: #999;
}

.arrow-icon {
  font-size: 12px;
  color: #909399;
  margin-left: 5px;
}

.main {
  background: #f3f4f6;
  padding: 25px;
}
</style>
