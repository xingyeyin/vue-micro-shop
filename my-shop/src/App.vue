<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useCartStore } from './store/cart'

const router = useRouter()
const route = useRoute()
const cartStore = useCartStore()

const active = computed(() => {
  const paths = ['/', '/category', '/message', '/profile']
  return paths.indexOf(route.path)
})

const showTabbar = computed(() => {
  return ['/', '/category', '/message', '/profile'].includes(route.path)
})

const cartCount = computed(() => cartStore.totalCount)

const switchTab = (index) => {
  const paths = ['/', '/category', '/message', '/profile']
  router.push(paths[index])
}
</script>

<template>
  <div class="app-container">
    <router-view :key="$route.fullPath" />
    <van-tabbar v-if="showTabbar" v-model="active" @change="switchTab" class="custom-tabbar">
      <van-tabbar-item icon="wap-home">首页</van-tabbar-item>
      <van-tabbar-item icon="apps-o">分类</van-tabbar-item>
      <van-tabbar-item icon="comment-o">消息</van-tabbar-item>
      <van-tabbar-item icon="user-o">我的</van-tabbar-item>
    </van-tabbar>
    <div 
      v-if="showTabbar && cartCount > 0"
      class="floating-cart"
      @click="router.push('/cart')"
    >
      <van-icon name="shopping-cart-o" size="28" color="#fff" />
      <div class="cart-count">{{ cartCount > 99 ? '99+' : cartCount }}</div>
    </div>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.app-container {
  min-height: 100vh;
  background-color: #f8f9fa;
}

/* 底部导航栏美化 */
.custom-tabbar {
  height: 60px;
  padding-bottom: env(safe-area-inset-bottom);
  background: rgba(255, 255, 255, 0.95) !important;
  backdrop-filter: blur(10px);
  box-shadow: 0 -2px 20px rgba(0, 0, 0, 0.08);
}

.custom-tabbar .van-tabbar-item {
  color: #999;
  font-size: 11px;
}

.custom-tabbar .van-tabbar-item--active {
  color: #ff6b6b;
}

.custom-tabbar .van-tabbar-item__icon {
  font-size: 22px;
  margin-bottom: 3px;
}

.custom-tabbar .van-tabbar-item__text {
  font-weight: 500;
}

/* 浮动购物车按钮 */
.floating-cart {
  position: fixed;
  right: 15px;
  bottom: 80px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff6b6b, #ff8e53);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 20px rgba(255, 107, 107, 0.5);
  z-index: 1000;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    transform: scale(1);
    box-shadow: 0 6px 20px rgba(255, 107, 107, 0.5);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 8px 25px rgba(255, 107, 107, 0.6);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 6px 20px rgba(255, 107, 107, 0.5);
  }
}

.floating-cart:active {
  transform: scale(0.95);
}

.cart-count {
  position: absolute;
  top: -5px;
  right: -5px;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  background: #333;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 滚动条美化 */
::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}

::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 2px;
}

/* 全局过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 按钮点击效果 */
button:active {
  opacity: 0.8;
}
</style>
