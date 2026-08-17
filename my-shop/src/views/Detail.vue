<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '../store/cart'
import { useProductsStore } from '../store/products'
import { showToast, showDialog } from 'vant'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()
const productsStore = useProductsStore()

const product = ref(null)
const selectedSpec = ref('')
const selectedColor = ref('')
const activeTab = ref(0)

const reviews = ref([
  { id: 1, userName: '小明', score: 5, content: '质量很好，穿着很舒服，物流也很快！', createTime: '2024-01-15', anonymous: false },
  { id: 2, userName: '购物达人', score: 4, content: '整体还不错，包装精美', createTime: '2024-01-14', anonymous: true },
  { id: 3, userName: '时尚女孩', score: 5, content: '很喜欢，颜色很正，尺码合适', createTime: '2024-01-13', anonymous: false }
])

const avgScore = computed(() => {
  if (reviews.value.length === 0) return 0
  const sum = reviews.value.reduce((acc, r) => acc + r.score, 0)
  return (sum / reviews.value.length).toFixed(1)
})

const loadProduct = () => {
  const id = route.params.id
  const found = productsStore.getProductById(id)
  if (found) {
    product.value = { ...found, image: found.images[0] }
    selectedSpec.value = found.specs && found.specs.length > 0 ? found.specs[0] : ''
    selectedColor.value = found.colors && found.colors.length > 0 ? found.colors[0] : ''
  } else {
    showToast('商品不存在')
  }
}

onMounted(() => { loadProduct() })
watch(() => route.params.id, () => { loadProduct() }, { immediate: true })

const currentImage = ref(0)
const selectedSpecColor = computed(() => { return `已选：${selectedSpec.value}码 / ${selectedColor.value}` })

const handleAddToCart = () => {
  if (!product.value || product.value.stock <= 0) {
    showToast('库存不足，无法添加到购物车')
    return
  }
  cartStore.addToCart({ ...product.value, selectedSpec: selectedSpec.value, selectedColor: selectedColor.value })
  showToast({ message: '已加入购物车', icon: 'success' })
}

const handleBuyNow = () => {
  if (!product.value || product.value.stock <= 0) {
    showToast('库存不足，无法购买')
    return
  }
  cartStore.addToCart({ ...product.value, selectedSpec: selectedSpec.value, selectedColor: selectedColor.value })
  router.push('/cart')
}

const goToCart = () => { router.push('/cart') }
const goBack = () => { router.back() }
const handleMore = () => { showToast('更多功能开发中') }
const handleService = () => { router.push('/chat/2') }
</script>

<template>
  <div class="detail-container">
    <div class="detail-nav">
      <div class="nav-icon" @click="goBack"><van-icon name="arrow-left" /></div>
      <div class="nav-title">商品详情</div>
      <div class="nav-icon" @click="handleMore"><van-icon name="ellipsis" /></div>
    </div>

    <van-loading v-if="!product" class="loading" />

    <template v-else>
      <div class="image-section">
        <van-swipe @change="currentImage = $event" indicator-color="#ff6b6b" class="detail-swipe" :height="375">
          <van-swipe-item v-for="(img, index) in product.images" :key="index"><img :src="img" alt="" class="detail-img" /></van-swipe-item>
        </van-swipe>
        <div class="image-indicator">
          <span v-for="(img, index) in product.images" :key="index" :class="['indicator-dot', { active: currentImage === index }]"></span>
        </div>
      </div>

      <div class="price-section">
        <div class="price-main">
          <span class="current-price"><span class="price-symbol">¥</span>{{ product.price }}</span>
          <span class="original-price">¥{{ product.originalPrice }}</span>
          <div class="discount-tag">限时折扣</div>
        </div>
        <div class="sales-info">
          <span>销量 {{ product.sales }}件</span>
          <span>库存 {{ product.stock }}件</span>
        </div>
      </div>

      <div class="name-section">
        <h2 class="product-name">{{ product.name }}</h2>
        <p class="product-desc">{{ product.description }}</p>
        <div class="product-tags">
          <span class="tag">爆款</span>
          <span class="tag">品质保障</span>
          <span class="tag">急速发货</span>
        </div>
      </div>

      <div class="spec-section">
        <van-cell title="规格" :value="selectedSpec" />
        <div class="spec-group">
          <div class="spec-label">尺码</div>
          <div class="spec-options">
            <span v-for="spec in product.specs" :key="spec" :class="['spec-item', { active: selectedSpec === spec }]" @click="selectedSpec = spec">{{ spec }}</span>
          </div>
        </div>
        <van-cell title="颜色" :value="selectedColor" />
        <div class="spec-group">
          <div class="spec-label">颜色分类</div>
          <div class="spec-options">
            <span v-for="color in product.colors" :key="color" :class="['spec-item', { active: selectedColor === color }]" @click="selectedColor = color">{{ color }}</span>
          </div>
        </div>
      </div>

      <van-cell-group title="商品参数" class="params-section">
        <van-cell v-for="(param, index) in product.parameters" :key="index" :title="param.label" :value="param.value" />
      </van-cell-group>

      <van-tabs v-model:active="activeTab" class="detail-tabs">
        <van-tab title="商品详情">
          <div class="desc-section">
            <div class="section-title">商品介绍</div>
            <div class="desc-content">
              <p>{{ product.description }}</p>
              <ul class="desc-list">
                <li>面料：100%纯棉，柔软舒适</li>
                <li>版型：修身剪裁，突显身材</li>
                <li>做工：精细缝制，不易脱线</li>
                <li>洗涤：支持机洗，方便打理</li>
              </ul>
            </div>
          </div>
        </van-tab>
        <van-tab title="用户评价">
          <div class="review-section">
            <div class="review-header">
              <span class="review-count">共 {{ reviews.length }} 条评价</span>
              <span class="review-score">综合评分 {{ avgScore }} 分</span>
            </div>
            <div class="review-list">
              <div class="review-item" v-for="review in reviews" :key="review.id">
                <div class="review-user">
                  <div class="user-avatar"><van-icon name="user-o" size="24" /></div>
                  <div class="user-info">
                    <span class="user-name">{{ review.anonymous ? '匿名用户' : review.userName }}</span>
                    <div class="review-stars">
                      <van-icon v-for="i in 5" :key="i" name="star" :size="16" :color="i <= review.score ? '#ffd21e' : '#e0e0e0'" />
                    </div>
                  </div>
                  <span class="review-time">{{ review.createTime }}</span>
                </div>
                <div class="review-content">{{ review.content }}</div>
              </div>
            </div>
            <div v-if="reviews.length === 0" class="empty-review">
              <van-icon name="star-o" size="48" color="#ccc" />
              <span>暂无评价</span>
            </div>
          </div>
        </van-tab>
      </van-tabs>

      <div class="bottom-bar">
        <div class="bar-icons">
          <div class="icon-item" @click="handleService"><van-icon name="service-o" size="22" /><span>客服</span></div>
          <div class="icon-item" @click="goToCart"><van-icon name="shopping-cart-o" size="22" /><span>购物车</span><div v-if="cartStore.totalCount > 0" class="cart-badge">{{ cartStore.totalCount }}</div></div>
        </div>
        <div class="bar-buttons">
          <van-button class="add-btn" @click="handleAddToCart">加入购物车</van-button>
          <van-button class="buy-btn" color="linear-gradient(135deg, #ff6b6b, #ff8e53)" @click="handleBuyNow">立即购买</van-button>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.detail-container { padding-bottom: 70px; background: #f8f9fa; }
.detail-nav { position: fixed; top: 0; left: 0; right: 0; display: flex; justify-content: space-between; align-items: center; padding: 10px 15px; background: rgba(255,255,255,0.95); backdrop-filter: blur(10px); z-index: 100; }
.nav-icon { width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.05); border-radius: 50%; font-size: 18px; cursor: pointer; }
.nav-title { font-size: 16px; font-weight: 600; color: #333; }
.image-section { position: relative; margin-top: 56px; }
.detail-swipe { width: 100%; background: #fff; }
.detail-img { width: 100%; height: 100%; object-fit: cover; }
.image-indicator { position: absolute; bottom: 15px; left: 50%; transform: translateX(-50%); display: flex; gap: 8px; }
.indicator-dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.5); transition: all 0.3s; }
.indicator-dot.active { width: 20px; border-radius: 4px; background: #ff6b6b; }
.price-section { background: #fff; padding: 20px; }
.price-main { display: flex; align-items: baseline; gap: 10px; }
.current-price { font-size: 32px; font-weight: 700; color: #ff6b6b; }
.price-symbol { font-size: 18px; }
.original-price { font-size: 14px; color: #999; text-decoration: line-through; }
.discount-tag { padding: 4px 10px; background: linear-gradient(135deg, #ff6b6b, #ff8e53); color: #fff; font-size: 11px; border-radius: 10px; margin-left: auto; }
.sales-info { display: flex; gap: 20px; margin-top: 10px; font-size: 12px; color: #999; }
.name-section { background: #fff; padding: 0 20px 20px; border-top: 1px solid #f0f0f0; }
.product-name { font-size: 18px; font-weight: 700; color: #333; margin: 0; line-height: 1.5; }
.product-desc { font-size: 14px; color: #666; margin: 8px 0 0 0; line-height: 1.6; }
.product-tags { display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap; }
.tag { padding: 4px 10px; background: #fef6f6; color: #ff6b6b; font-size: 11px; border-radius: 10px; }
.spec-section { background: #fff; margin-top: 10px; padding: 0 16px; }
.spec-group { padding: 15px 0; }
.spec-label { font-size: 14px; color: #333; font-weight: 600; margin-bottom: 10px; }
.spec-options { display: flex; flex-wrap: wrap; gap: 10px; }
.spec-item { padding: 10px 20px; border: 2px solid #eee; border-radius: 8px; font-size: 14px; color: #666; transition: all 0.3s; cursor: pointer; }
.spec-item.active { border-color: #ff6b6b; color: #ff6b6b; background: #fef6f6; }
.params-section { margin-top: 10px; }
.desc-section { background: #fff; margin-top: 10px; padding: 20px; }
.section-title { font-size: 16px; font-weight: 700; color: #333; margin-bottom: 15px; padding-left: 10px; border-left: 3px solid #ff6b6b; }
.desc-content p { font-size: 14px; color: #666; line-height: 1.8; margin: 0 0 15px 0; }
.desc-list { margin: 0; padding-left: 20px; list-style: none; }
.desc-list li { font-size: 14px; color: #666; line-height: 2; position: relative; padding-left: 15px; }
.desc-list li::before { content: '•'; position: absolute; left: 0; color: #ff6b6b; }
.bottom-bar { position: fixed; bottom: 0; left: 0; right: 0; display: flex; align-items: center; padding: 10px 15px; padding-bottom: calc(10px + env(safe-area-inset-bottom)); background: #fff; box-shadow: 0 -2px 20px rgba(0,0,0,0.1); z-index: 100; }
.bar-icons { display: flex; gap: 20px; }
.icon-item { position: relative; display: flex; flex-direction: column; align-items: center; gap: 3px; color: #666; font-size: 10px; cursor: pointer; }
.cart-badge { position: absolute; top: -5px; right: -8px; min-width: 16px; height: 16px; padding: 0 4px; background: #ff6b6b; color: #fff; font-size: 10px; border-radius: 8px; display: flex; align-items: center; justify-content: center; }
.bar-buttons { display: flex; margin-left: auto; gap: 10px; }
.add-btn { padding: 0 20px; border-color: #ff6b6b; color: #ff6b6b; border-radius: 20px; font-weight: 600; }
.buy-btn { padding: 0 25px; border: none; border-radius: 20px; font-weight: 600; }
</style>
