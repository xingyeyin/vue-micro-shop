﻿﻿﻿﻿﻿﻿﻿<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showToast, showLoadingToast, closeToast, showDialog } from 'vant'

const route = useRoute()
const router = useRouter()
const loading = ref(true)

const orderId = route.query.orderId
const aftersaleType = ref(route.query.type === 'return' ? 'return' : 'refund')

const reasonOptions = [
  '商品质量问题',
  '与描述不符',
  '尺码不合适',
  '拍错/买错',
  '不想要了',
  '其他原因'
]

const order = ref({
  id: orderId || 'DD20240114002',
  status: '待发货',
  items: [
    { 
      id: 1, 
      productId: 3,
      name: '运动休闲鞋', 
      spec: '38码',
      color: '白色',
      price: 299, 
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20casual%20shoes%20white%20sneakers&image_size=square', 
      count: 1
    }
  ]
})

const form = ref({
  type: aftersaleType.value,
  reason: '',
  description: '',
  images: []
})

const typeLabel = computed(() => form.value.type === 'refund' ? '仅退款' : '退货退款')

const handleSubmit = () => {
  if (!form.value.reason) {
    showToast('请选择售后原因')
    return
  }
  
  showDialog({
    title: '确认申请',
    message: '确认申请' + typeLabel.value + '？\n原因：' + form.value.reason,
    confirmButtonText: '确认申请',
    cancelButtonText: '再想想'
  }).then(() => {
    showToast('售后申请提交成功')
    setTimeout(() => {
      router.push('/aftersale/list')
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
  <div class="aftersale-apply-page">
    <div class="nav-header">
      <div class="nav-back" @click="goBack">
        <van-icon name="arrow-left" size="20" />
      </div>
      <div class="nav-title">申请售后</div>
      <div class="nav-placeholder"></div>
    </div>

    <div v-if="loading" class="loading-state">
      <van-loading type="spinner" size="40px" color="#ff4d4f" />
      <div class="loading-text">加载中...</div>
    </div>

    <div v-else class="apply-content">
      <div class="order-info">
        <div class="order-id">订单号：{{ order.id }}</div>
        <div class="product-item" v-for="item in order.items" :key="item.id">
          <img :src="item.image" class="product-img" alt="" />
          <div class="product-info">
            <div class="product-name">{{ item.name }}</div>
            <div class="product-spec">{{ item.color }} / {{ item.spec }}</div>
            <div class="product-price">¥{{ item.price }}</div>
          </div>
        </div>
      </div>

      <div class="form-section">
        <div class="section-title">售后类型</div>
        <div class="type-options">
          <div 
            class="type-option" 
            :class="{ active: form.type === 'refund' }"
            @click="form.type = 'refund'"
          >
            <van-icon name="credit-card" size="24" />
            <span>仅退款</span>
          </div>
          <div 
            class="type-option" 
            :class="{ active: form.type === 'return' }"
            @click="form.type = 'return'"
          >
            <van-icon name="refresh" size="24" />
            <span>退货退款</span>
          </div>
        </div>
      </div>

      <div class="form-section">
        <div class="section-title">
          <span>售后原因</span>
          <span class="required">*</span>
        </div>
        <div class="reason-list">
          <div 
            class="reason-item" 
            v-for="reason in reasonOptions" 
            :key="reason"
            :class="{ active: form.reason === reason }"
            @click="form.reason = reason"
          >
            <van-icon name="check" v-if="form.reason === reason" size="16" color="#ff4d4f" />
            <span>{{ reason }}</span>
          </div>
        </div>
      </div>

      <div class="form-section">
        <div class="section-title">问题描述</div>
        <textarea 
          v-model="form.description" 
          class="desc-input" 
          placeholder="请描述您遇到的问题..."
          maxlength="200"
        ></textarea>
        <div class="input-count">{{ form.description.length }}/200</div>
      </div>

      <div class="form-section">
        <div class="section-title">上传凭证</div>
        <div class="image-upload">
          <div class="upload-item" v-for="(img, index) in form.images" :key="index">
            <img :src="img" class="upload-img" alt="" />
            <van-icon name="cross" class="delete-icon" @click="form.images.splice(index, 1)" />
          </div>
          <div class="upload-btn" v-if="form.images.length < 5" @click="showToast('图片上传功能开发中')">
            <van-icon name="plus" size="24" color="#999" />
          </div>
        </div>
        <div class="upload-hint">最多上传5张图片作为凭证</div>
      </div>
    </div>

    <div class="submit-bar">
      <van-button type="primary" block @click="handleSubmit">提交申请</van-button>
    </div>
  </div>
</template>

<style scoped>
.aftersale-apply-page {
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

.apply-content {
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
  margin: 4px 0;
}

.product-price {
  font-size: 14px;
  font-weight: 600;
  color: #ff4d4f;
}

.form-section {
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

.type-options {
  display: flex;
  gap: 12px;
}

.type-option {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  border: 2px solid #eee;
  border-radius: 8px;
  transition: all 0.2s;
}

.type-option.active {
  border-color: #ff4d4f;
  background: #fff5f5;
}

.type-option span {
  margin-top: 8px;
  font-size: 14px;
  color: #333;
}

.reason-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.reason-item {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  background: #f8f9fa;
  border-radius: 20px;
  font-size: 13px;
  color: #333;
  transition: all 0.2s;
}

.reason-item.active {
  background: #fff0f0;
  color: #ff4d4f;
}

.reason-item span {
  margin-left: 6px;
}

.desc-input {
  width: 100%;
  height: 100px;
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
