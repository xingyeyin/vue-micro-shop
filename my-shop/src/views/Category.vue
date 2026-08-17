<!--
  文件: Category.vue
  对应: 课本图8-5
  组件: van-row, van-col, van-icon, van-empty
  功能: 分类列表 + better-scroll双向联动 + 查看全部 + 鼠标滚轮支持
-->
<script setup>
import { ref, onMounted, onUnmounted, nextTick, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProductsStore } from '../store/products'
import BScroll from 'better-scroll'

const router = useRouter()
const productsStore = useProductsStore()

// ========== 分类数据（扩展更多分类） ==========
const categoryList = [
  { id: 1, name: '女装' },
  { id: 2, name: '男装' },
  { id: 3, name: '鞋靴' },
  { id: 4, name: '箱包' },
  { id: 5, name: '配饰' },
  { id: 6, name: '数码' },
  { id: 7, name: '家居' },
  { id: 8, name: '食品' },
  { id: 9, name: '美妆' },
  { id: 10, name: '母婴' },
  { id: 11, name: '运动' },
  { id: 12, name: '图书' }
]

// 获取分类下的商品
const getCategoryProducts = (categoryId) => {
  return productsStore.getProductsByCategory(categoryId).map(p => ({
    id: p.id,
    name: p.name,
    price: p.price,
    image: p.images[0]
  }))
}

// 分类商品数据
const categories = computed(() => {
  return categoryList.map(cat => {
    const children = getCategoryProducts(cat.id)
    return { id: cat.id, name: cat.name, children }
  })
})

// ========== 状态 ==========
const activeIndex = ref(0)
const isScrolling = ref(false)
const showScrollTop = ref(false)

// DOM refs
const leftSidebar = ref(null)
const rightWrapper = ref(null)
const rightContent = ref(null)

// BetterScroll 实例
let leftBS = null
let rightBS = null

// ========== 左侧菜单点击 → 右侧滚动 ==========
const handleLeftClick = (index) => {
  if (index < 0 || index >= categories.length) return
  
  activeIndex.value = index
  isScrolling.value = true
  
  if (leftBS) {
    const leftContent = leftSidebar.value?.querySelector('.left-content')
    if (leftContent) {
      const leftItems = leftContent.querySelectorAll('.sidebar-item')
      if (leftItems && leftItems[index]) {
        leftBS.scrollToElement(leftItems[index], 300, 0, -20)
      }
    }
  }
  
  if (rightBS && rightWrapper.value) {
    const content = rightWrapper.value.querySelector('.right-content')
    if (content) {
      const groups = content.querySelectorAll('.category-group')
      if (groups && groups[index]) {
        rightBS.scrollToElement(groups[index], 300, 0, 0)
      }
    }
  }
  
  setTimeout(() => {
    isScrolling.value = false
  }, 350)
}

// ========== 右侧滚动 → 左侧高亮同步 ==========
const handleRightScroll = (pos) => {
  if (isScrolling.value) return
  
  const scrollY = Math.abs(pos.y)
  
  // 显示/隐藏回到顶部按钮
  showScrollTop.value = scrollY > 300
  
  if (rightWrapper.value) {
    const content = rightWrapper.value.querySelector('.right-content')
    if (!content) return
    
    const groups = content.querySelectorAll('.category-group')
    if (!groups || groups.length === 0) return
    
    let newIndex = 0
    for (let i = 0; i < groups.length; i++) {
      const group = groups[i]
      const offsetTop = group.offsetTop
      
      if (scrollY >= offsetTop - 50) {
        newIndex = i
      }
    }
    
    if (newIndex !== activeIndex.value && newIndex < categories.length) {
      activeIndex.value = newIndex
      
      if (leftBS) {
        const leftContent = leftSidebar.value?.querySelector('.left-content')
        if (leftContent) {
          const leftItems = leftContent.querySelectorAll('.sidebar-item')
          if (leftItems && leftItems[newIndex]) {
            leftBS.scrollToElement(leftItems[newIndex], 200, 0, -20)
          }
        }
      }
    }
  }
}

// ========== 鼠标滚轮事件处理 ==========
const handleWheel = (e) => {
  if (!rightBS) return
  
  e.preventDefault()
  e.stopPropagation()
  
  const delta = e.deltaY || e.detail || e.wheelDelta
  const direction = delta > 0 ? 1 : -1
  const scrollAmount = direction * 80
  
  if (rightBS) {
    const currentY = Math.abs(rightBS.y)
    const maxScroll = rightBS.maxScrollY
    
    if (direction > 0 && currentY < maxScroll) {
      rightBS.scrollBy(0, scrollAmount, 60)
    } else if (direction < 0 && currentY > 0) {
      rightBS.scrollBy(0, scrollAmount, 60)
    }
  }
}

// ========== 回到顶部 ==========
const scrollToTop = () => {
  if (rightBS) {
    rightBS.scrollTo(0, 0, 500)
  }
}

// ========== 查看全部 ==========
const goToAllGoods = (category) => {
  router.push(`/all-goods/${category.id}`)
}

// ========== 商品详情 ==========
const goDetail = (id) => {
  router.push(`/detail/${id}`)
}

// ========== 初始化 BetterScroll ==========
const initBetterScroll = () => {
  nextTick(() => {
    if (leftSidebar.value) {
      leftBS = new BScroll(leftSidebar.value, {
        click: true,
        taps: true,
        bounce: true,
        mouseWheel: true,
        wheelSpeed: 20
      })
    }
    
    if (rightWrapper.value) {
      rightBS = new BScroll(rightWrapper.value, {
        probeType: 3,
        click: true,
        taps: true,
        bounce: true,
        scrollX: false,
        scrollY: true,
        mouseWheel: true,
        wheelSpeed: 20,
        wheelPropagation: false
      })
      
      rightBS.on('scroll', handleRightScroll)
      rightBS.on('scrollEnd', () => {
        isScrolling.value = false
      })
    }
  })
}

// ========== 销毁 BetterScroll ==========
const destroyBetterScroll = () => {
  if (leftBS) {
    leftBS.destroy()
    leftBS = null
  }
  if (rightBS) {
    rightBS.off('scroll', handleRightScroll)
    rightBS.destroy()
    rightBS = null
  }
}

// 生命周期
onMounted(() => {
  initBetterScroll()
})

onUnmounted(() => {
  destroyBetterScroll()
})
</script>

<template>
  <div class="category-container">
    <!-- 左侧分类菜单 -->
    <div class="left-sidebar" ref="leftSidebar">
      <div class="left-content">
        <div 
          v-for="(item, index) in categories" 
          :key="item.id"
          :class="['sidebar-item', { active: activeIndex === index }]"
          @click="handleLeftClick(index)"
        >
          <div class="sidebar-indicator"></div>
          <span class="sidebar-text">{{ item.name }}</span>
        </div>
      </div>
    </div>

    <!-- 右侧商品列表 -->
    <div 
      class="right-wrapper" 
      ref="rightWrapper"
      @wheel.prevent="handleWheel"
      @mousewheel.prevent="handleWheel"
      @DOMMouseScroll.prevent="handleWheel"
    >
      <div class="right-content">
        <div 
          v-for="(category, cIndex) in categories" 
          :key="category.id"
          class="category-group"
          :data-index="cIndex"
        >
          <!-- 分组标题 -->
          <div class="group-header">
            <span class="group-title">{{ category.name }}</span>
            <span class="group-more" @click.stop="goToAllGoods(category)">
              查看全部 <van-icon name="arrow" />
            </span>
          </div>
          
          <!-- 商品网格 -->
          <van-row :gutter="10">
            <van-col 
              span="8" 
              v-for="child in category.children" 
              :key="child.id"
            >
              <div class="product-item" @click="goDetail(child.id)">
                <div class="item-img-wrapper">
                  <img :src="child.image" class="item-img" alt="" />
                </div>
                <span class="item-name">{{ child.name }}</span>
                <span class="item-price">¥{{ child.price }}</span>
              </div>
            </van-col>
          </van-row>
        </div>
      </div>
      
      <!-- 回到顶部按钮 -->
      <transition name="fade">
        <div 
          v-show="showScrollTop" 
          class="scroll-top-btn"
          @click="scrollToTop"
        >
          <van-icon name="arrow-up" size="20" />
        </div>
      </transition>
    </div>
  </div>
</template>

<style scoped>
/* ========== 容器布局 ========== */
.category-container {
  display: flex;
  height: calc(100vh - 50px);
  background: #f5f5f5;
}

/* ========== 左侧菜单 ========== */
.left-sidebar {
  width: 85px;
  height: 100%;
  background: #fff;
  overflow: hidden;
  flex-shrink: 0;
}

.left-content {
  padding-bottom: 10px;
}

.sidebar-item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 60px;
  cursor: pointer;
  transition: all 0.25s ease;
  border-left: 3px solid transparent;
  background: transparent;
}

/* 激活状态 */
.sidebar-item.active {
  background: linear-gradient(90deg, #fff5f5 0%, #fff 100%);
  border-left-color: #ff4d4f;
}

.sidebar-indicator {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 0;
  background: #ff4d4f;
  border-radius: 0 2px 2px 0;
  transition: height 0.25s ease;
}

.sidebar-item.active .sidebar-indicator {
  height: 28px;
}

.sidebar-text {
  font-size: 13px;
  color: #666;
  font-weight: 400;
  transition: all 0.25s ease;
  z-index: 1;
}

.sidebar-item.active .sidebar-text {
  color: #ff4d4f;
  font-weight: 600;
  font-size: 14px;
}

/* ========== 右侧商品列表 ========== */
.right-wrapper {
  flex: 1;
  height: 100%;
  overflow: hidden;
  background: #f5f5f5;
}

.right-content {
  padding-bottom: 20px;
}

.category-group {
  padding: 15px;
  background: #fff;
  margin-bottom: 10px;
}

/* 分组标题 */
.group-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  margin-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
}

.group-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  position: relative;
  padding-left: 10px;
}

.group-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 14px;
  background: linear-gradient(180deg, #ff6b6b, #ff8e53);
  border-radius: 2px;
}

.group-more {
  font-size: 12px;
  color: #ff4d4f;
  display: flex;
  align-items: center;
  gap: 2px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.2s;
}

.group-more:active {
  background: #fff5f5;
}

/* 商品项 */
.product-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 10px 0;
  cursor: pointer;
  transition: transform 0.2s ease;
  background: #fff;
  border-radius: 8px;
}

.product-item:active {
  transform: scale(0.96);
  background: #fafafa;
}

.item-img-wrapper {
  width: 75px;
  height: 75px;
  border-radius: 8px;
  overflow: hidden;
  background: #f9f9f9;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.item-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-item:hover .item-img {
  transform: scale(1.05);
}

.item-name {
  font-size: 12px;
  color: #333;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: 100%;
}

.item-price {
  font-size: 13px;
  color: #ff4d4f;
  font-weight: 600;
}

/* ========== 滚动条美化 ========== */
.right-wrapper :deep(.bscroll-vertical-scrollbar),
.right-wrapper :deep(.bscroll-indicator) {
  width: 4px !important;
  background: rgba(0, 0, 0, 0.08) !important;
  border-radius: 2px !important;
}

.right-wrapper :deep(.bscroll-indicator) {
  background: rgba(0, 0, 0, 0.15) !important;
}

.left-sidebar :deep(.bscroll-vertical-scrollbar) {
  width: 3px !important;
  opacity: 0.3 !important;
}

/* ========== 回到顶部按钮 ========== */
.scroll-top-btn {
  position: fixed;
  right: 20px;
  bottom: 100px;
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #ff6b6b 0%, #ff8e53 100%);
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.35);
  cursor: pointer;
  z-index: 100;
  transition: all 0.3s ease;
}

.scroll-top-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(255, 107, 107, 0.45);
}

.scroll-top-btn:active {
  transform: scale(0.95);
}

/* 淡入淡出动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* ========== 鼠标滚轮支持提示 ========== */
.right-wrapper {
  cursor: default;
}
</style>
