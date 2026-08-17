<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../store/cart'
import { showConfirmDialog, showToast } from 'vant'

const router = useRouter()
const cartStore = useCartStore()

const selectAll = computed(() => {
  if (cartStore.cartItems.length === 0) return false
  return cartStore.cartItems.every(item => item.checked)
})

const handleCheck = (id) => {
  cartStore.toggleChecked(id)
}

const handleUpdateCount = (id, count) => {
  cartStore.updateCount(id, count)
}

const handleRemove = async (id) => {
  try {
    await showConfirmDialog({ message: '确定删除该商品？' })
    cartStore.removeFromCart(id)
    showToast('已删除')
  } catch (e) {
    // 用户取消
  }
}

const handleSelectAll = (checked) => {
  cartStore.toggleAll(checked)
}

const handleCheckout = async () => {
  if (cartStore.checkedCount === 0) {
    showToast('请选择要结算的商品')
    return
  }
  try {
    await showConfirmDialog({
      message: `共${cartStore.checkedCount}件商品，合计¥${cartStore.totalPrice.toFixed(2)}，确定提交订单吗？`
    })
    showToast('订单提交成功')
  } catch (e) {
    // 用户取消
  }
}

const goShopping = () => {
  router.push('/')
}
</script>

<template>
  <div class="cart-page">
    <van-nav-bar title="购物车" left-arrow @click-left="router.back()" />

    <!-- 空购物车状态 -->
    <div v-if="cartStore.cartItems.length === 0" class="empty-cart">
      <van-empty description="购物车空空如也" image="https://picsum.photos/200">
        <template #default>
          <van-button type="primary" round color="linear-gradient(135deg, #667eea 0%, #764ba2 100%)" @click="goShopping">
            去逛逛
          </van-button>
        </template>
      </van-empty>
    </div>

    <!-- 商品列表 -->
    <div v-else class="cart-content">
      <van-cell-group inset>
        <div v-for="item in cartStore.cartItems" :key="item.id" class="cart-item">
          <van-checkbox 
            :checked="item.checked" 
            @change="handleCheck(item.id)" 
            class="item-checkbox"
          />
          <van-image 
            :src="item.images && item.images[0] ? item.images[0] : (item.image || `https://picsum.photos/80/80?random=${item.id}`)" 
            width="80" 
            height="80" 
            round 
            class="item-image"
          />
          <div class="item-details">
            <div class="item-name">{{ item.name }}</div>
            <div class="item-price">¥{{ item.price }}</div>
            <div class="item-bottom">
              <van-stepper 
                :model-value="item.count" 
                @change="handleUpdateCount(item.id, $event)"
                min="1"
                integer
              />
              <van-button 
                type="default" 
                size="small" 
                icon="delete-o" 
                @click="handleRemove(item.id)"
                class="delete-btn"
              />
            </div>
          </div>
        </div>
      </van-cell-group>

      <!-- 结算信息 -->
      <div class="cart-info">
        <span>共{{ cartStore.totalCount }}件商品</span>
      </div>
    </div>

    <!-- 底部结算栏 -->
    <div v-if="cartStore.cartItems.length > 0" class="bottom-bar">
      <van-checkbox 
        :checked="selectAll" 
        @change="handleSelectAll" 
        class="select-all"
      >
        <span class="select-text">全选</span>
      </van-checkbox>
      <div class="total-section">
        <span class="total-label">合计：</span>
        <span class="total-price">¥{{ cartStore.totalPrice.toFixed(2) }}</span>
      </div>
      <van-button 
        type="primary" 
        color="linear-gradient(135deg, #ff6b6b, #ff8e53)" 
        round
        @click="handleCheckout"
      >
        结算({{ cartStore.checkedCount }})
      </van-button>
    </div>
  </div>
</template>

<style scoped>
.cart-page {
  min-height: 100vh;
  background: #f7f8fa;
  padding-bottom: 60px;
}

.empty-cart {
  padding-top: 100px;
}

.cart-content {
  padding-top: 10px;
}

.cart-item {
  display: flex;
  align-items: center;
  padding: 12px;
  background: #fff;
  margin-bottom: 10px;
}

.item-checkbox {
  margin-right: 10px;
}

.item-image {
  margin-right: 12px;
  flex-shrink: 0;
}

.item-details {
  flex: 1;
  min-width: 0;
}

.item-name {
  font-size: 14px;
  color: #323233;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-bottom: 4px;
}

.item-price {
  font-size: 16px;
  color: #ee0a24;
  font-weight: 600;
  margin-bottom: 8px;
}

.item-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.delete-btn {
  border: none;
  color: #969799;
  padding: 0;
  background: transparent;
}

.delete-btn:hover {
  color: #ee0a24;
}

.cart-info {
  text-align: right;
  padding: 10px 20px;
  font-size: 12px;
  color: #969799;
}

.bottom-bar {
  position: fixed;
  bottom: 50px;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  padding: 10px 16px;
  background: #fff;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
  z-index: 100;
}

.select-all {
  margin-right: 10px;
}

.select-text {
  font-size: 14px;
  color: #323233;
}

.total-section {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-right: 15px;
}

.total-label {
  font-size: 14px;
  color: #646566;
}

.total-price {
  font-size: 18px;
  color: #ee0a24;
  font-weight: 600;
}
</style>
