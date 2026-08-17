<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showToast, showLoadingToast, closeToast, showDialog } from 'vant'

const route = useRoute()
const router = useRouter()
const loading = ref(true)
const orderId = route.query.orderId

const rating = ref(5)
const content = ref('')
const images = ref([])
const isAnonymous = ref(false)

const order = ref({
  id: orderId || 'DD20240112004',
  items: [
    { 
      id: 1, 
      productId: 5,
      name: '商务衬衫', 
      spec: 'L码',
      color: '白色',
      price: 159, 
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20shirt%20men%20formal%20white&image_size=square', 
      count: 1
    }
  ]
})

const submitReview = () => {
  if (!content.value.trim()) {
    showToast('请输入评价内容')
    return
  }
  
  showDialog({
    title: '确认提交',
    message: '确定要提交这条评价吗？',
    confirmButtonText: '确认提交',
    cancelButtonText: '再编辑'
  }).then(() => {
    showToast('评价提交成功，等待审核')
    setTimeout(() => {
      router.push('/orders')
    }, 1500)
  }).catch(() => {})
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  showLoadingToast({
    message: '加载中...',
    forbidClick: true,
    loadingType: 'spinner'
  })
  
  setTimeout(() => {
    closeToast()
    loading.value = false
  }, 500)
})
</script>

<template>
  <div class="review-page">
    <div class="nav-header">
      <div class="nav-back" @click="goBack">
        <van-icon name="arrow-left" size="20" />
      </div>
      <div class="nav-title">商品评价</div>
      <div class="nav-placeholder"></div>
    </div>

    <div v-if="loading" class="loading-state">
      <van-loading type="spinner" size="40px" color="#ff4d4f" />
      <div class="loading-text">加载中...</div>
    </div>

    <div v-else class="review-content">
      <div class="order-info">
        <div class="order-id">订单号：{{ order.id }}</div>
        <div class="product-item" v-for="item in order.items" :key="item.id">
          <img :src="item.image" class="product-img" alt="" />
          <div class="product-info">
            <div class="product-name">{{ item.name }}</div>
            <div class="product-spec">{{ item.color }} / {{ item.spec }}</div>
          </div>
        </div>
      </div>

      <div class="review-section">
        <div class="section-title">
          <span>星级评分</span>
          <span class="required">*</span>
        </div>
        <div class="rating-stars">
          <van-icon 
            v-for="i in 5" 
            :key="i" 
            name="star" 
            :size="36" 
            :color="i <= rating ? '#ffd21e' : '#e0e0e0'"
            @click="rating = i"
          />
        </div>
        <div class="rating-text">{{ rating === 5 ? '非常满意' : rating === 4 ? '满意' : rating === 3 ? '一般' : rating === 2 ? '不满意' : '非常不满意' }}</div>
      </div>

      <div class="review-section">
        <div class="section-title">
          <span>评价内容</span>
          <span class="required">*</span>
        </div>
        <textarea 
          v-model="content" 
          class="review-input" 
          placeholder="请输入您对商品的评价，分享您的购物体验..."
          maxlength="500"
        ></textarea>
        <div class="input-count">{{ content.length }}/500</div>
      </div>

      <div class="review-section">
        <div class="section-title">上传图片</div>
        <div class="image-upload">
          <div class="upload-item" v-for="(img, index) in images" :key="index">
            <img :src="img" class="upload-img" alt="" />
            <van-icon name="cross" class="delete-icon" @click="images.splice(index, 1)" />
          </div>
          <div class="upload-btn" v-if="images.length < 9" @click="showToast('图片上传功能开发中')">
            <van-icon name="plus" size="24" color="#999" />
          </div>
        </div>
        <div class="upload-hint">最多上传9张图片</div>
      </div>

      <div class="review-section">
        <div class="anonymous-switch">
          <span class="switch-label">匿名评价</span>
          <van-switch v-model="isAnonymous" />
        </div>
      </div>
    </div>

    <div class="submit-bar">
      <van-button type="primary" block @click="submitReview">提交评价</van-button>
    </div>
  </div>
</template>

<style scoped>
.review-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 100px;
}

.nav-header {
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  z-index: 100;
}

.nav-back {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;
  transition: background 0.2s;
}

.nav-back:active {
  background: #f5f5f5;
}

.nav-title {
  flex: 1;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  text-align: center;
}

.nav-placeholder {
  width: 36px;
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-top: 100px;
  gap: 15px;
}

.loading-text {
  font-size: 14px;
  color: #999;
}

.review-content {
  padding: 16px;
}

.order-info {
  background: #fff;
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 16px;
}

.order-id {
  font-size: 12px;
  color: #999;
  margin-bottom: 12px;
}

.product-item {
  display: flex;
  align-items: center;
}

.product-img {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
}

.product-info {
  flex: 1;
  margin-left: 12px;
}

.product-name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.product-spec {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

.review-section {
  background: #fff;
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 16px;
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
}

.required {
  color: #ff4d4f;
  margin-left: 4px;
}

.rating-stars {
  display: flex;
  gap: 12px;
}

.rating-text {
  font-size: 14px;
  color: #999;
  margin-top: 12px;
}

.review-input {
  width: 100%;
  height: 150px;
  padding: 12px;
  border: 1px solid #eee;
  border-radius: 8px;
  font-size: 14px;
  resize: none;
}

.input-count {
  text-align: right;
  font-size: 12px;
  color: #999;
  margin-top: 8px;
}

.image-upload {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.upload-item {
  position: relative;
  width: 80px;
  height: 80px;
}

.upload-img {
  width: 100%;
  height: 100%;
  border-radius: 8px;
  object-fit: cover;
}

.delete-icon {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 20px;
  height: 20px;
  background: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #666;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.upload-btn {
  width: 80px;
  height: 80px;
  border: 2px dashed #ddd;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.upload-hint {
  font-size: 12px;
  color: #999;
  margin-top: 10px;
}

.anonymous-switch {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.switch-label {
  font-size: 14px;
  color: #333;
}

.submit-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px 16px;
  background: #fff;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
}

.submit-bar .van-button {
  height: 44px;
}
</style>
