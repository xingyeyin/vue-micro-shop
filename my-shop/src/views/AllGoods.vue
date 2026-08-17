﻿﻿﻿﻿﻿﻿﻿<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '../store/products'
import { showLoadingToast, closeToast } from 'vant'

const route = useRoute()
const router = useRouter()
const productsStore = useProductsStore()

const loading = ref(true)
const categoryId = computed(() => parseInt(route.params.id))

const categoryNames = {
  1: '女装',
  2: '男装',
  3: '鞋靴',
  4: '箱包',
  5: '配饰',
  6: '数码'
}

const categoryName = computed(() => categoryNames[categoryId.value] || '全部商品')

const products = computed(() => {
  return productsStore.getProductsByCategory(categoryId.value).map(p => ({
    id: p.id,
    categoryId: p.categoryId,
    name: p.name,
    price: p.price,
    image: p.images[0],
    sales: p.sales
  }))
})

const goBack = () => {
  router.back()
}

const goDetail = (id) => {
  router.push('/detail/' + id)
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
  <div class="all-goods-page">
    <div class="nav-header">
      <div class="nav-back" @click="goBack">
        <van-icon name="arrow-left" size="20" />
      </div>
      <div class="nav-title">{{ categoryName }}</div>
      <div class="nav-info">共{{ products.length }}件商品</div>
    </div>

    <div class="goods-content" v-if="!loading">
      <van-empty v-if="products.length === 0" description="该分类暂无商品" class="empty-state" />
      
      <van-row :gutter="12" v-else>
        <van-col span="12" v-for="product in products" :key="product.id">
          <div class="product-card" @click="goDetail(product.id)">
            <div class="card-img-wrapper">
              <img :src="product.image" class="card-img" alt="" />
            </div>
            <div class="card-info">
              <div class="card-name">{{ product.name }}</div>
              <div class="card-bottom">
                <span class="card-price">¥{{ product.price }}</span>
                <span class="card-sales">销量 {{ product.sales }}</span>
              </div>
            </div>
          </div>
        </van-col>
      </van-row>
    </div>

    <div v-else class="loading-state">
      <van-loading type="spinner" size="40px" color="#ff4d4f" />
      <div class="loading-text">正在加载商品...</div>
    </div>
  </div>
</template>

<style scoped>
.all-goods-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 20px;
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

.nav-info {
  font-size: 12px;
  color: #999;
}

.goods-content {
  padding: 12px;
}

.empty-state {
  margin-top: 60px;
}

.product-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 12px;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.product-card:active {
  transform: scale(0.98);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.card-img-wrapper {
  width: 100%;
  padding-top: 100%;
  position: relative;
  background: #f9f9f9;
}

.card-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-info {
  padding: 12px;
}

.card-name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-bottom: 8px;
}

.card-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-price {
  font-size: 16px;
  font-weight: 700;
  color: #ff4d4f;
}

.card-sales {
  font-size: 11px;
  color: #999;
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
</style>
