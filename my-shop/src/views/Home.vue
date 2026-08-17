<!--
  文件: Home.vue
  对应: 课本图8-1~8-4 + 新增4大活动板块
  组件: van-search, van-swipe, van-grid, van-count-down, van-card, van-tabbar
  功能: 搜索/轮播/功能按钮/限时抢购/积分入口/优惠券/每周上新/人气推荐/会员入口
-->
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import { useProductsStore } from '../store/products'
import { showToast, showConfirmDialog } from 'vant'

const router = useRouter()
const userStore = useUserStore()
const productsStore = useProductsStore()

const searchValue = ref('')

// 轮播图
const banners = [
  { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20clothing%20sale%20banner%20elegant%20women%20dress%20summer%20collection&image_size=landscape_16_9' },
  { id: 2, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20shoes%20fashion%20sale%20banner%20modern%20sneakers%20collection&image_size=landscape_16_9' },
  { id: 3, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20bags%20accessories%20elegant%20fashion%20banner&image_size=landscape_16_9' }
]

// 功能按钮
const gridItems = [
  { id: 1, name: '限时抢购', icon: 'clock-o', color: '#FF6B6B', path: '' },
  { id: 2, name: '积分商城', icon: 'gem-o', color: '#4ECDC4', path: '/points' },
  { id: 3, name: '优惠券', icon: 'coupon-o', color: '#FFE66D', path: '/coupons' },
  { id: 4, name: '会员中心', icon: 'vip-card-o', color: '#95E1D3', path: '/vip' },
  { id: 5, name: '更多分类', icon: 'apps-o', color: '#A8E6CF', path: '/category' }
]

// 限时抢购 - 使用productsStore的数据
const time = Date.now() + 2 * 60 * 60 * 1000
const flashSaleProducts = computed(() => {
  return productsStore.flashSaleProducts
})

// 可领取优惠券
const claimableCoupons = ref([
  { id: 201, name: '新人专享券', amount: 20, condition: 99, expire: '2026-12-31' },
  { id: 202, name: '满减优惠券', amount: 50, condition: 299, expire: '2026-12-31' },
  { id: 203, name: '超级满减券', amount: 100, condition: 599, expire: '2026-11-30' }
])

// 每周上新 - 使用productsStore的数据
const weeklyNewProducts = computed(() => {
  return productsStore.products.slice(0, 4).map(p => ({
    id: p.id,
    name: p.name,
    price: p.price,
    image: p.images[0]
  }))
})

// 人气推荐 - 使用productsStore的数据
const hotProducts = computed(() => {
  return productsStore.products.slice(0, 3).map(p => ({
    id: p.id,
    name: p.name,
    price: p.price,
    image: p.images[0],
    sales: p.sales
  }))
})

const goDetail = (id) => router.push(`/detail/${id}`)

const goWeeklyMore = () => {
  router.push('/category')
}

const goHotMore = () => {
  router.push('/category')
}

const onSearch = (value) => {
  if (value) {
    showToast(`搜索：${value}`)
    router.push('/category')
  }
}

const onCancel = () => {
  searchValue.value = ''
}

const onGridClick = (item) => {
  if (item.path) {
    if (!userStore.isLogin && (item.name === '积分商城' || item.name === '会员中心')) {
      router.push('/login')
      return
    }
    router.push(item.path)
  } else {
    // 限时抢购
    showToast('限时抢购区，快来抢购！')
  }
}

const handleGrab = (product) => {
  if (product.sold >= product.total) {
    showToast('已抢光')
    return
  }
  product.sold++
  showToast({ message: '抢购成功！', icon: 'success' })
  router.push(`/detail/${product.id}`)
}

const handleClaim = (coupon) => {
  if (!userStore.isLogin) {
    showConfirmDialog({
      title: '请先登录',
      message: '领取优惠券需要先登录账号'
    }).then(() => {
      router.push('/login')
    }).catch(() => {})
    return
  }
  const result = userStore.claimCoupon(coupon)
  showToast({ message: result, icon: 'success' })
}

const goPoints = () => {
  if (!userStore.isLogin) {
    router.push('/login')
    return
  }
  router.push('/points')
}

const goVip = () => {
  if (!userStore.isLogin) {
    router.push('/login')
    return
  }
  router.push('/vip')
}
</script>

<template>
  <div class="home-container">
    <!-- 搜索框 -->
    <div class="search-header">
      <van-search
        v-model="searchValue"
        placeholder="请输入搜索关键词"
        show-action
        search-trigger="enter"
        @search="onSearch"
        @cancel="onCancel"
        @clear="onCancel"
        class="search-bar"
      />
    </div>

    <!-- 轮播图 -->
    <div class="banner-wrapper">
      <van-swipe class="banner-swipe" :autoplay="3000" indicator-color="#ff6b6b">
        <van-swipe-item v-for="banner in banners" :key="banner.id">
          <img :src="banner.image" class="banner-img" />
        </van-swipe-item>
      </van-swipe>
    </div>

    <!-- 功能按钮 -->
    <van-grid :gutter="5" :column-num="5" class="grid-section">
      <van-grid-item 
        v-for="item in gridItems" 
        :key="item.id"
        :text="item.name"
        @click="onGridClick(item)"
      >
        <template #icon>
          <div class="grid-icon-wrapper" :style="{ backgroundColor: item.color }">
            <van-icon :name="item.icon" size="24" color="#fff" />
          </div>
        </template>
      </van-grid-item>
    </van-grid>

    <!-- 限时抢购模块 -->
    <div class="flash-sale">
      <div class="flash-header">
        <div class="flash-title">
          <span class="flash-icon">⚡</span>
          <span>限时抢购</span>
        </div>
        <div class="flash-timer">
          <span class="timer-label">距结束</span>
          <van-count-down :time="time" format="HH:mm:ss" class="countdown" />
        </div>
      </div>
      <div class="flash-scroll">
        <div 
          v-for="product in flashSaleProducts" 
          :key="product.id"
          class="flash-item"
        >
          <img :src="product.image" class="flash-img" />
          <div class="flash-info">
            <div class="flash-name">{{ product.name }}</div>
            <div class="flash-price-row">
              <span class="flash-price">¥{{ product.price }}</span>
              <span class="flash-original">¥{{ product.originalPrice }}</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: (product.sold/product.total*100) + '%' }"></div>
            </div>
            <div class="flash-progress-text">已抢{{ product.sold }}件</div>
            <button 
              :class="['grab-btn', { grabbed: product.sold >= product.total }]"
              @click="handleGrab(product)"
            >
              {{ product.sold >= product.total ? '已抢光' : '立即抢' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 积分商城快捷入口 -->
    <div class="points-entry" @click="goPoints">
      <div class="points-icon">💎</div>
      <div class="points-content">
        <div class="points-title">积分商城</div>
        <div class="points-subtitle">积分兑好礼 · 签到赚积分</div>
      </div>
      <div class="points-btn">立即进入</div>
    </div>

    <!-- 优惠券领取区 -->
    <div class="coupon-section">
      <div class="section-title-row">
        <span class="section-title">🎫 领券中心</span>
        <span class="more-link" @click="router.push('/coupons')">查看更多</span>
      </div>
      <div class="coupon-list">
        <div v-for="coupon in claimableCoupons" :key="coupon.id" class="coupon-card">
          <div class="coupon-left">
            <div class="coupon-amount">
              <span class="symbol">¥</span>
              <span class="num">{{ coupon.amount }}</span>
            </div>
            <div class="coupon-condition">满{{ coupon.condition }}元可用</div>
          </div>
          <div class="coupon-right">
            <div class="coupon-name">{{ coupon.name }}</div>
            <div class="coupon-expire">至 {{ coupon.expire }}</div>
            <button class="claim-btn" @click="handleClaim(coupon)">立即领取</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 每周上新 -->
    <div class="section-block">
      <div class="section-header">
        <span class="section-title">✨ 每周上新</span>
        <span class="more-link" @click="goWeeklyMore">查看更多 <van-icon name="arrow" /></span>
      </div>
      <div class="weekly-scroll">
        <div 
          v-for="product in weeklyNewProducts" 
          :key="product.id"
          class="weekly-item"
          @click="goDetail(product.id)"
        >
          <img :src="product.image" class="weekly-img" />
          <span class="weekly-name">{{ product.name }}</span>
          <span class="weekly-price">¥{{ product.price }}</span>
        </div>
      </div>
    </div>

    <!-- 人气推荐 -->
    <div class="section-block">
      <div class="section-header">
        <span class="section-title">💖 人气推荐</span>
        <span class="more-link" @click="goHotMore">查看更多 <van-icon name="arrow" /></span>
      </div>
      <div class="hot-list">
        <div 
          v-for="product in hotProducts" 
          :key="product.id"
          class="hot-item"
          @click="goDetail(product.id)"
        >
          <img :src="product.image" class="hot-img" />
          <div class="hot-info">
            <span class="hot-name">{{ product.name }}</span>
            <div class="hot-meta">
              <span class="hot-sales">已售 {{ product.sales }}</span>
              <span class="hot-price">¥{{ product.price }}</span>
            </div>
          </div>
          <van-icon name="arrow" class="hot-arrow" />
        </div>
      </div>
    </div>

    <!-- 会员中心入口 -->
    <div class="vip-entry" @click="goVip">
      <div class="vip-bg"></div>
      <div class="vip-content">
        <div class="vip-left">
          <div class="vip-icon">👑</div>
          <div class="vip-info">
            <div class="vip-name">{{ userStore.isLogin ? userStore.userInfo.name : '游客' }}</div>
            <div class="vip-level">
              <span class="vip-icon-mini">🥇</span>
              <span>{{ userStore.isLogin ? userStore.userInfo.level : '立即开通会员' }}</span>
            </div>
          </div>
        </div>
        <div class="vip-right">
          <div class="vip-points-num">{{ userStore.isLogin ? userStore.userInfo.points : 0 }}</div>
          <div class="vip-points-label">积分</div>
          <div class="vip-arrow">→</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-container {
  padding-bottom: 100px;
  background: #f5f5f5;
}

.search-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 0 0 8px;
}

.search-bar {
  background: transparent;
}

.search-bar :deep(.van-search__content) {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
}

/* 轮播图 */
.banner-wrapper {
  margin: 0 12px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.banner-swipe {
  width: 100%;
  height: 180px;
}

.banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 功能按钮 */
.grid-section {
  margin: 12px;
  background: #fff;
  border-radius: 12px;
  padding: 15px 0;
}

.grid-icon-wrapper {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);
}

/* 限时抢购 */
.flash-sale {
  background: linear-gradient(135deg, #ff6b6b 0%, #ff8e53 100%);
  margin: 12px;
  border-radius: 12px;
  padding: 15px;
  color: #fff;
}

.flash-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.flash-title {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 17px;
  font-weight: 700;
}

.flash-icon {
  font-size: 20px;
}

.flash-timer {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
}

.countdown {
  color: #fff;
  font-size: 14px;
  font-weight: 600;
}

.flash-scroll {
  display: flex;
  gap: 10px;
  overflow-x: auto;
}

.flash-scroll::-webkit-scrollbar { display: none; }

.flash-item {
  flex-shrink: 0;
  width: 110px;
  background: #fff;
  border-radius: 8px;
  padding: 8px;
  color: #333;
}

.flash-img {
  width: 100%;
  height: 90px;
  border-radius: 6px;
  object-fit: cover;
}

.flash-info {
  margin-top: 5px;
}

.flash-name {
  font-size: 12px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.flash-price-row {
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin: 4px 0;
}

.flash-price {
  font-size: 16px;
  font-weight: 700;
  color: #ff6b6b;
}

.flash-original {
  font-size: 10px;
  color: #999;
  text-decoration: line-through;
}

.progress-bar {
  height: 5px;
  background: #ffe0e0;
  border-radius: 3px;
  overflow: hidden;
  margin: 4px 0 2px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #ff6b6b, #ff8e53);
  border-radius: 3px;
}

.flash-progress-text {
  font-size: 10px;
  color: #999;
}

.grab-btn {
  width: 100%;
  margin-top: 5px;
  padding: 5px 0;
  background: linear-gradient(135deg, #ff6b6b, #ff8e53);
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.grab-btn.grabbed {
  background: #ccc;
}

/* 积分入口 */
.points-entry {
  display: flex;
  align-items: center;
  margin: 12px;
  padding: 15px;
  background: linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%);
  border-radius: 12px;
  color: #fff;
}

.points-icon {
  font-size: 36px;
  margin-right: 12px;
}

.points-content {
  flex: 1;
}

.points-title {
  font-size: 16px;
  font-weight: 700;
}

.points-subtitle {
  font-size: 12px;
  opacity: 0.9;
  margin-top: 3px;
}

.points-btn {
  padding: 6px 15px;
  background: #fff;
  color: #4ecdc4;
  border-radius: 15px;
  font-size: 12px;
  font-weight: 600;
}

/* 优惠券区 */
.coupon-section {
  background: #fff;
  margin: 12px;
  border-radius: 12px;
  padding: 15px;
}

.section-title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.section-title {
  font-size: 15px;
  font-weight: 700;
  color: #333;
}

.more-link {
  font-size: 12px;
  color: #999;
}

.coupon-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.coupon-card {
  display: flex;
  background: linear-gradient(135deg, #fff5f5, #fff);
  border: 1px dashed #ff6b6b;
  border-radius: 10px;
  overflow: hidden;
}

.coupon-left {
  width: 100px;
  background: linear-gradient(135deg, #ff6b6b, #ff8e53);
  color: #fff;
  padding: 15px 0;
  text-align: center;
}

.coupon-amount .symbol {
  font-size: 14px;
}

.coupon-amount .num {
  font-size: 28px;
  font-weight: 700;
}

.coupon-condition {
  font-size: 10px;
  margin-top: 3px;
  opacity: 0.9;
}

.coupon-right {
  flex: 1;
  padding: 10px 15px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
}

.coupon-name {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.coupon-expire {
  font-size: 10px;
  color: #999;
}

.claim-btn {
  align-self: flex-start;
  padding: 4px 15px;
  background: linear-gradient(135deg, #ff6b6b, #ff8e53);
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 3px;
}

/* 区块通用 */
.section-block {
  background: #fff;
  margin: 12px;
  padding: 15px;
  border-radius: 12px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-size: 15px;
  font-weight: 700;
  color: #333;
}

.weekly-scroll {
  display: flex;
  gap: 10px;
  overflow-x: auto;
}

.weekly-scroll::-webkit-scrollbar { display: none; }

.weekly-item {
  flex-shrink: 0;
  width: 90px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.weekly-img {
  width: 90px;
  height: 90px;
  border-radius: 8px;
  object-fit: cover;
}

.weekly-name {
  font-size: 12px;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.weekly-price {
  font-size: 13px;
  font-weight: 700;
  color: #ff6b6b;
}

.hot-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.hot-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid #f5f5f5;
}

.hot-img {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
}

.hot-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.hot-name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.hot-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
}

.hot-sales {
  color: #999;
}

.hot-price {
  color: #ff6b6b;
  font-weight: 700;
  font-size: 14px;
}

.hot-arrow {
  color: #ccc;
}

/* 会员入口 */
.vip-entry {
  position: relative;
  margin: 12px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.vip-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 50%, #b8860b 100%);
}

.vip-content {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  color: #fff;
}

.vip-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.vip-icon {
  font-size: 36px;
}

.vip-name {
  font-size: 15px;
  font-weight: 700;
}

.vip-level {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  background: rgba(255, 215, 0, 0.15);
  color: #ffd700;
  padding: 3px 10px;
  border-radius: 10px;
  margin-top: 3px;
  display: inline-flex;
  width: fit-content;
}

.vip-icon-mini {
  font-size: 12px;
}

.vip-right {
  display: flex;
  align-items: center;
  gap: 8px;
  text-align: center;
}

.vip-points-num {
  font-size: 20px;
  font-weight: 700;
  color: #ffd700;
}

.vip-points-label {
  font-size: 11px;
  opacity: 0.9;
}

.vip-arrow {
  font-size: 18px;
  color: #ffd700;
}
</style>
