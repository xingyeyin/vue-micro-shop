<script setup>import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { showToast } from 'vant';
const route = useRoute();
const router = useRouter();
const statusFilter = ref(route.query.status || '全部');
const statusOptions = ['全部', '待付款', '待发货', '待收货', '待评价', '售后'];
const orders = ref([
 {
 id: 'DD20240115001',
 status: '待付款',
 createTime: '2024-01-15 14:30:00',
 totalPrice: 158,
 items: [
 { id: 1, name: '时尚休闲T恤', price: 99, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20casual%20t-shirt%20white%20cotton&image_size=square', count: 1 },
 { id: 2, name: '潮流牛仔裤', price: 199, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20jeans%20blue%20denim&image_size=square', count: 1 }
 ]
 },
 {
 id: 'DD20240114002',
 status: '待发货',
 createTime: '2024-01-14 10:20:00',
 totalPrice: 299,
 items: [
 { id: 3, name: '运动休闲鞋', price: 299, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20casual%20shoes%20white%20sneakers&image_size=square', count: 1 }
 ]
 },
 {
 id: 'DD20240113003',
 status: '待收货',
 createTime: '2024-01-13 09:15:00',
 totalPrice: 399,
 items: [
 { id: 4, name: '品牌手提包', price: 399, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20handbag%20leather%20elegant&image_size=square', count: 1 }
 ]
 },
 {
 id: 'DD20240112004',
 status: '待评价',
 createTime: '2024-01-12 16:45:00',
 totalPrice: 159,
 items: [
 { id: 5, name: '商务衬衫', price: 159, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20shirt%20men%20formal%20white&image_size=square', count: 1 }
 ]
 },
 {
 id: 'DD20240111005',
 status: '售后',
 createTime: '2024-01-11 11:30:00',
 totalPrice: 999,
 items: [
 { id: 6, name: '智能手表', price: 999, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20watch%20modern%20fitness%20tracker&image_size=square', count: 1 }
 ]
 }
]);
const filteredOrders = computed(() => {
 if (statusFilter.value === '全部') {
 return orders.value;
 }
 return orders.value.filter(order => order.status === statusFilter.value);
});
const handleOrderAction = (order) => {
 switch (order.status) {
 case '待付款':
 showToast('跳转到支付页面');
 break;
 case '待发货':
 showToast('订单正在处理中');
 break;
 case '待收货':
 showToast('确认收货成功');
 break;
 case '待评价':
 showToast('跳转到评价页面');
 break;
 case '售后':
 showToast('售后处理中');
 break;
 }
};
const goDetail = (orderId) => {
 router.push('/order/detail/' + orderId);
};
const goBack = () => {
 router.back();
};
</script>

<template>
  <div class="orders-page">
    <van-nav-bar title="我的订单" left-arrow @click-left="goBack" />

    <!-- 状态筛选 -->
    <van-tabs v-model="statusFilter" class="status-tabs">
      <van-tab v-for="status in statusOptions" :key="status" :title="status" />
    </van-tabs>

    <!-- 订单列表 -->
    <div class="orders-list">
      <div v-if="filteredOrders.length === 0" class="empty-state">
        <van-empty description="暂无订单" />
      </div>

      <div v-for="order in filteredOrders" :key="order.id" class="order-card">
        <div class="order-header">
          <span class="order-id">订单号: {{ order.id }}</span>
          <span class="order-status" :class="order.status">{{ order.status }}</span>
        </div>
        <div class="order-items">
          <div 
            v-for="item in order.items" 
            :key="item.id" 
            class="order-item"
            @click="goDetail(order.id)"
          >
            <van-image :src="item.image" width="60" height="60" round />
            <div class="item-info">
              <span class="item-name">{{ item.name }}</span>
              <span class="item-price">¥{{ item.price }}</span>
              <span class="item-count">x{{ item.count }}</span>
            </div>
          </div>
        </div>
        <div class="order-footer">
          <span class="order-time">{{ order.createTime }}</span>
          <div class="order-total">
            <span class="total-label">合计:</span>
            <span class="total-price">¥{{ order.totalPrice }}</span>
          </div>
        </div>
        <div class="order-actions">
          <van-button 
            type="default" 
            size="small" 
            @click="goDetail(order.id)"
          >查看详情</van-button>
          <van-button 
            type="primary" 
            size="small" 
            @click="handleOrderAction(order)"
          >{{ order.status === '待付款' ? '去付款' : (order.status === '待收货' ? '确认收货' : '再次购买') }}</van-button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.orders-page {
  min-height: 100vh;
  background: #f7f8fa;
}

.status-tabs {
  background: #fff;
}

.orders-list {
  padding: 15px;
}

.order-card {
  background: #fff;
  border-radius: 12px;
  padding: 15px;
  margin-bottom: 15px;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid #f0f0f0;
}

.order-id {
  font-size: 13px;
  color: #666;
}

.order-status {
  font-size: 13px;
  font-weight: 600;
}

.order-status.待付款 { color: #ff6b6b; }
.order-status.待发货 { color: #4ecdc4; }
.order-status.待收货 { color: #ffe66d; }
.order-status.待评价 { color: #95e1d3; }
.order-status.售后 { color: #ff8e53; }

.order-items {
  margin-bottom: 12px;
}

.order-item {
  display: flex;
  gap: 12px;
  margin-bottom: 10px;
  padding: 8px;
  background: #fafafa;
  border-radius: 8px;
}

.order-item:last-child {
  margin-bottom: 0;
}

.item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.item-name {
  font-size: 14px;
  color: #333;
}

.item-price {
  font-size: 14px;
  color: #ff6b6b;
  font-weight: 600;
}

.item-count {
  font-size: 12px;
  color: #999;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 10px;
  border-top: 1px solid #f0f0f0;
}

.order-time {
  font-size: 12px;
  color: #999;
}

.order-total {
  display: flex;
  align-items: baseline;
}

.total-label {
  font-size: 13px;
  color: #666;
}

.total-price {
  font-size: 16px;
  color: #ff6b6b;
  font-weight: 600;
}

.order-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid #f0f0f0;
}

.empty-state {
  padding: 50px 0;
}
</style>