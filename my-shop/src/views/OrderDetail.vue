<script setup>import { ref, computed, onMounted } from "vue"; import { useRoute, useRouter } from "vue-router"; import { showToast, showLoadingToast, closeToast, showDialog } from "vant"; const route = useRoute(); const router = useRouter(); const loading = ref(true); const orderId = route.params.orderId; const showCancelModal = ref(false); const cancelReason = ref(""); const cancelReasons = ["不想买了", "信息填写错误，重新拍", "重复下单", "价格太贵", "其他原因"]; const order = ref({ id: orderId || "DD20240112003", createTime: "2024-01-12 15:30:00", payMethod: "微信支付", status: "待发货", statusLabel: "待发货", totalAmount: 299, shippingFee: 0, payAmount: 299, address: { name: "张三", phone: "138****8888", province: "浙江省", city: "杭州市", district: "西湖区", detail: "文三路 xxx 号 xxx 小区 x 栋 xxx 室" }, items: [{ id: 1, productId: 3, name: "运动休闲鞋", spec: "38码", color: "白色", price: 299, image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20casual%20shoes%20white%20sneakers&image_size=square", count: 1, subtotal: 299 }], logistics: { company: "顺丰速运", trackingNo: "SF1234567890", timeline: [{ time: "2024-01-13 10:00", status: "快件已揽收", description: "杭州市西湖区营业点已收件" }, { time: "2024-01-13 14:00", status: "快件已发出", description: "正在发往下一站" }, { time: "2024-01-14 09:00", status: "快件到达", description: "到达宁波市分拨中心" }] }, payTime: "2024-01-12 15:35:00" }); const statusActions = computed(() => { const actions = []; switch(order.value.status) { case "待付款": actions.push({ label: "去支付", type: "primary", action: "pay" }); actions.push({ label: "取消订单", type: "default", action: "cancel" }); break; case "待发货": actions.push({ label: "申请退款", type: "primary", action: "refund" }); break; case "待收货": actions.push({ label: "申请退货", type: "warning", action: "return" }); actions.push({ label: "确认收货", type: "primary", action: "receive" }); break; case "已完成": actions.push({ label: "去评价", type: "primary", action: "review" }); break; case "售后中": actions.push({ label: "查看售后", type: "default", action: "aftersale" }); break; } return actions; }); const handleAction = (action) => { switch(action) { case "pay": showToast("支付功能开发中"); break; case "cancel": showCancelModal.value = true; break; case "refund": router.push("/aftersale/apply?orderId=" + order.value.id + "&type=refund"); break; case "return": router.push("/aftersale/apply?orderId=" + order.value.id + "&type=return"); break; case "receive": showDialog({ title: "确认收货", message: "确认已收到商品？", confirmButtonText: "确认收货", cancelButtonText: "再想想" }).then(() => { showToast("已确认收货"); }).catch(() => {}); break; case "review": router.push("/review?orderId=" + order.value.id); break; case "aftersale": router.push("/aftersale/list"); break; } }; const confirmCancel = () => { if (!cancelReason.value) { showToast("请选择取消原因"); return; } showDialog({ title: "确认取消", message: "确定取消订单吗？\n取消原因：" + cancelReason.value, confirmButtonText: "确定取消", cancelButtonText: "继续购买" }).then(() => { showToast("订单已取消"); showCancelModal.value = false; setTimeout(() => { router.push("/orders"); }, 1500); }).catch(() => {}); }; const goBack = () => router.back(); const goDetail = (productId) => router.push("/detail/" + productId); onMounted(() => { showLoadingToast({ message: "加载中...", forbidClick: true, loadingType: "spinner" }); setTimeout(() => { closeToast(); loading.value = false; }, 500); });
</script>

<template>
  <div class="order-detail-page">
    <div class="nav-header">
      <div class="nav-back" @click="goBack"><van-icon name="arrow-left" size="20" /></div>
      <div class="nav-title">订单详情</div>
      <div class="nav-placeholder"></div>
    </div>
    <div v-if="loading" class="loading-state">
      <van-loading type="spinner" size="40px" color="#ff4d4f" />
      <div class="loading-text">加载中...</div>
    </div>
    <div v-else class="detail-content">
      <div class="status-bar">
        <span class="status-text">{{ order.statusLabel }}</span>
        <span class="order-id">订单号：{{ order.id }}</span>
      </div>
      <div class="address-card">
        <van-icon name="location-o" size="20" color="#ff4d4f" />
        <div class="address-info">
          <div class="address-user">{{ order.address.name }} {{ order.address.phone }}</div>
          <div class="address-detail">{{ order.address.province }}{{ order.address.city }}{{ order.address.district }}{{ order.address.detail }}</div>
        </div>
      </div>
      <div class="product-section">
        <div class="section-title">商品明细</div>
        <div class="product-item" v-for="item in order.items" :key="item.id" @click="goDetail(item.productId)">
          <img :src="item.image" class="product-img" />
          <div class="product-info">
            <div class="product-name">{{ item.name }}</div>
            <div class="product-spec">{{ item.color }} / {{ item.spec }}</div>
            <div class="product-bottom">
              <span class="product-price">¥{{ item.price }}</span>
              <span class="product-count">x{{ item.count }}</span>
            </div>
          </div>
          <div class="product-subtotal">¥{{ item.subtotal }}</div>
        </div>
      </div>
      <div class="info-section">
        <div class="info-row"><span class="info-label">下单时间</span><span class="info-value">{{ order.createTime }}</span></div>
        <div class="info-row"><span class="info-label">支付方式</span><span class="info-value">{{ order.payMethod }}</span></div>
        <div v-if="order.payTime" class="info-row"><span class="info-label">支付时间</span><span class="info-value">{{ order.payTime }}</span></div>
      </div>
      <div class="logistics-section" v-if="order.status === '待收货' || order.status === '已完成'">
        <div class="section-title">物流进度</div>
        <div class="logistics-header">
          <span class="logistics-company">{{ order.logistics.company }}</span>
          <span class="logistics-no">{{ order.logistics.trackingNo }}</span>
        </div>
        <van-timeline>
          <van-timeline-item v-for="(item, index) in order.logistics.timeline" :key="index" :color="index === 0 ? '#ff4d4f' : '#999'">
            <div class="timeline-status">{{ item.status }}</div>
            <div class="timeline-desc">{{ item.description }}</div>
            <div class="timeline-time">{{ item.time }}</div>
          </van-timeline-item>
        </van-timeline>
      </div>
      <div class="amount-section">
        <div class="amount-row"><span>商品金额</span><span>¥{{ order.totalAmount }}</span></div>
        <div class="amount-row"><span>运费</span><span>¥{{ order.shippingFee }}</span></div>
        <div class="amount-row total"><span>实付金额</span><span class="total-amount">¥{{ order.payAmount }}</span></div>
      </div>
    </div>
    <div v-if="statusActions.length > 0" class="action-bar">
      <van-button v-for="(action, index) in statusActions" :key="index" :type="action.type" :style="{ marginLeft: index > 0 ? '12px' : '0' }" @click="handleAction(action.action)">
        {{ action.label }}
      </van-button>
    </div>
    <van-dialog v-model:show="showCancelModal" title="取消订单" show-cancel-button>
      <div class="cancel-content">
        <div class="cancel-title">请选择取消原因</div>
        <div class="reason-list">
          <div class="reason-item" v-for="reason in cancelReasons" :key="reason" :class="{ active: cancelReason === reason }" @click="cancelReason = reason">
            <van-icon name="check" v-if="cancelReason === reason" size="16" color="#ff4d4f" />
            <span>{{ reason }}</span>
          </div>
        </div>
      </div>
      <template #footer>
        <van-button type="default" @click="showCancelModal = false">关闭</van-button>
        <van-button type="primary" @click="confirmCancel">确认取消</van-button>
      </template>
    </van-dialog>
  </div>
</template>

<style scoped>
.order-detail-page { min-height: 100vh; background: #f5f5f5; padding-bottom: 100px; }
.nav-header { position: sticky; top: 0; display: flex; align-items: center; padding: 12px 16px; background: #fff; border-bottom: 1px solid #f0f0f0; z-index: 100; }
.nav-back { width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; cursor: pointer; border-radius: 50%; }
.nav-back:active { background: #f5f5f5; }
.nav-title { flex: 1; font-size: 16px; font-weight: 600; color: #333; text-align: center; }
.nav-placeholder { width: 36px; }
.loading-state { display: flex; flex-direction: column; align-items: center; justify-content: center; padding-top: 100px; gap: 15px; }
.loading-text { font-size: 14px; color: #999; }
.detail-content { padding: 16px; }
.status-bar { background: #fff; padding: 16px; border-radius: 12px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.status-text { font-size: 16px; font-weight: 600; color: #ff4d4f; }
.order-id { font-size: 12px; color: #999; }
.address-card { background: #fff; padding: 16px; border-radius: 12px; display: flex; align-items: flex-start; margin-bottom: 16px; }
.address-info { flex: 1; margin-left: 12px; }
.address-user { font-size: 14px; color: #333; font-weight: 500; }
.address-detail { font-size: 13px; color: #666; margin-top: 4px; line-height: 1.5; }
.product-section { background: #fff; border-radius: 12px; padding: 16px; margin-bottom: 16px; }
.section-title { font-size: 15px; font-weight: 600; color: #333; margin-bottom: 16px; }
.product-item { display: flex; align-items: center; padding: 12px 0; border-bottom: 1px solid #f5f5f5; }
.product-item:last-child { border-bottom: none; }
.product-img { width: 80px; height: 80px; border-radius: 8px; object-fit: cover; }
.product-info { flex: 1; margin-left: 12px; }
.product-name { font-size: 14px; color: #333; font-weight: 500; }
.product-spec { font-size: 12px; color: #999; margin: 6px 0; }
.product-bottom { display: flex; justify-content: space-between; }
.product-price { font-size: 14px; font-weight: 600; color: #ff4d4f; }
.product-count { font-size: 13px; color: #999; }
.product-subtotal { font-size: 14px; font-weight: 600; color: #333; }
.info-section { background: #fff; border-radius: 12px; padding: 16px; margin-bottom: 16px; }
.info-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #f5f5f5; }
.info-row:last-child { border-bottom: none; }
.info-label { font-size: 14px; color: #999; }
.info-value { font-size: 14px; color: #333; }
.logistics-section { background: #fff; border-radius: 12px; padding: 16px; margin-bottom: 16px; }
.logistics-header { display: flex; justify-content: space-between; margin-bottom: 16px; }
.logistics-company { font-size: 14px; font-weight: 500; color: #333; }
.logistics-no { font-size: 13px; color: #999; }
.timeline-status { font-size: 14px; font-weight: 500; color: #333; }
.timeline-desc { font-size: 13px; color: #666; margin: 4px 0; }
.timeline-time { font-size: 12px; color: #999; }
.amount-section { background: #fff; border-radius: 12px; padding: 16px; }
.amount-row { display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px; }
.amount-row span:first-child { color: #999; }
.amount-row span:last-child { color: #333; }
.amount-row.total { padding-top: 12px; margin-top: 8px; border-top: 1px dashed #eee; }
.total-amount { font-size: 16px; font-weight: 600; color: #ff4d4f; }
.action-bar { position: fixed; bottom: 0; left: 0; right: 0; padding: 12px 16px; background: #fff; box-shadow: 0 -2px 10px rgba(0,0,0,0.05); display: flex; }
.action-bar .van-button { flex: 1; height: 44px; }
.cancel-content { padding: 16px 0; }
.cancel-title { font-size: 14px; font-weight: 600; color: #333; margin-bottom: 16px; }
.reason-list { display: flex; flex-wrap: wrap; gap: 10px; }
.reason-item { display: flex; align-items: center; padding: 10px 16px; background: #f8f9fa; border-radius: 20px; font-size: 13px; color: #333; }
.reason-item.active { background: #fff0f0; color: #ff4d4f; }
.reason-item span { margin-left: 6px; }
</style>
