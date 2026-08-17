<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useChatStore } from '../store/chat'
import { showDialog } from 'vant'

const router = useRouter()
const chatStore = useChatStore()
const dialogVisible = ref(false)
const currentMessage = ref(null)
const replyText = ref('')

const messages = ref([
  {
    id: 1,
    type: 'shop',
    title: '官方店铺',
    content: '您的订单已发货，预计3天送达',
    time: '10:30',
    unread: 2,
    avatar: 'https://picsum.photos/50/50?random=1',
    chatHistory: [
      { content: '您好，您的订单已于今天上午10点发货，快递单号：SF1234567890', isSelf: false, time: '10:30' },
      { content: '预计3天内送达，请注意查收', isSelf: false, time: '10:31' },
      { content: '好的，谢谢', isSelf: true, time: '10:32' }
    ]
  },
  {
    id: 2,
    type: 'subscribe',
    title: '订阅消息',
    content: '您关注的商品已降价',
    time: '09:15',
    unread: 1,
    avatar: 'https://picsum.photos/50/50?random=2',
    chatHistory: [
      { content: '您关注的"时尚休闲T恤"已降价至¥99，原价¥159', isSelf: false, time: '09:15' },
      { content: '降价通知：点击查看详情', isSelf: false, time: '09:15' }
    ]
  },
  {
    id: 3,
    type: 'service',
    title: '在线客服',
    content: '您好，有什么可以帮您的？',
    time: '昨天',
    unread: 0,
    avatar: 'https://picsum.photos/50/50?random=3',
    chatHistory: [
      { content: '您好，欢迎来到商城客服中心', isSelf: false, time: '昨天 14:00' },
      { content: '您好，有什么可以帮您的？', isSelf: false, time: '昨天 14:01' },
      { content: '我想咨询一下退换货政策', isSelf: true, time: '昨天 14:05' },
      { content: '自收到商品之日起7天内可申请退换货，15天内可申请换货', isSelf: false, time: '昨天 14:06' },
      { content: '好的，谢谢', isSelf: true, time: '昨天 14:10' },
      { content: '不客气，祝您购物愉快！', isSelf: false, time: '昨天 14:11' }
    ]
  },
  {
    id: 4,
    type: 'system',
    title: '系统通知',
    content: '新用户专享优惠券已发放',
    time: '昨天',
    unread: 1,
    avatar: 'https://picsum.photos/50/50?random=4',
    chatHistory: [
      { content: '恭喜！您已获得新用户专享优惠券', isSelf: false, time: '昨天' },
      { content: '满99减20优惠券已发放到您的账户', isSelf: false, time: '昨天' },
      { content: '有效期至本月底，请尽快使用', isSelf: false, time: '昨天' }
    ]
  },
  {
    id: 5,
    type: 'activity',
    title: '活动推送',
    content: '双十一狂欢节即将开始',
    time: '2天前',
    unread: 0,
    avatar: 'https://picsum.photos/50/50?random=5',
    chatHistory: [
      { content: '双十一狂欢节火热筹备中！', isSelf: false, time: '2天前' },
      { content: '11月11日当天全场5折起', isSelf: false, time: '2天前' },
      { content: '更多优惠信息请关注活动页面', isSelf: false, time: '2天前' }
    ]
  }
])

const getTypeName = (type) => {
  const typeMap = {
    shop: '店铺消息',
    subscribe: '订阅消息',
    service: '客服消息',
    system: '系统通知',
    activity: '活动推送'
  }
  return typeMap[type] || '消息'
}

const showChat = (msg) => {
  dialogVisible.value = true
  currentMessage.value = msg
}

// 跳转到聊天详情页面
const goChat = (conversationId) => {
  router.push(`/chat/${conversationId}`)
}

const closeDialog = () => {
  dialogVisible.value = false
  currentMessage.value = null
  replyText.value = ''
}

const handleReply = () => {
  if (!replyText.value.trim()) {
    return
  }
  // 添加回复消息到聊天历史
  if (currentMessage.value) {
    const now = new Date()
    const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`
    currentMessage.value.chatHistory.push({
      content: replyText.value,
      isSelf: true,
      time: timeStr
    })
    // 同步更新到chatStore
    const conv = chatStore.conversations.find(c => c.id === currentMessage.value.id)
    if (conv) {
      conv.lastMessage = replyText.value
      conv.time = timeStr
    }
  }
  replyText.value = ''
  dialogVisible.value = false
  currentMessage.value = null
}

const onLoad = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve()
    }, 500)
  })
}
</script>

<template>
  <div class="message-container">
    <!-- 页面标题 -->
    <div class="message-header">
      <h2>消息中心</h2>
    </div>

    <!-- 消息列表 - 完整连接chat store -->
    <div class="conv-list">
      <div 
        v-for="conv in chatStore.conversations" 
        :key="conv.id" 
        class="conv-item"
        @click="goChat(conv.id)"
      >
        <div class="conv-avatar">
          <img :src="conv.avatar" alt="" />
          <div v-if="conv.unread > 0" class="conv-badge">{{ conv.unread }}</div>
        </div>
        <div class="conv-info">
          <div class="conv-row1">
            <span class="conv-name">{{ conv.name }}</span>
            <span class="conv-time">{{ conv.time }}</span>
          </div>
          <div class="conv-row2">
            <span class="conv-last">{{ conv.lastMessage }}</span>
            <span class="conv-type">{{ getTypeName(conv.type) }}</span>
          </div>
        </div>
        <van-icon name="arrow" class="conv-arrow" />
      </div>
    </div>

    <!-- 聊天内容弹窗 -->
    <van-dialog
      v-model:show="dialogVisible"
      :title="currentMessage ? currentMessage.title : ''"
      show-cancel-button
      cancel-button-text="关闭"
      confirm-button-text="回复"
      @cancel="closeDialog"
      @confirm="handleReply"
      class="chat-dialog"
    >
      <div class="chat-content" v-if="currentMessage">
        <div class="chat-type-tag">{{ getTypeName(currentMessage.type) }}</div>
        <div class="chat-history">
          <div
            v-for="(chat, index) in currentMessage.chatHistory"
            :key="index"
            :class="['chat-item', { 'chat-self': chat.isSelf }]"
          >
            <div class="chat-bubble">
              <span class="chat-text">{{ chat.content }}</span>
              <span class="chat-time">{{ chat.time }}</span>
            </div>
          </div>
        </div>
        <div class="reply-input-wrap">
          <input
            v-model="replyText"
            type="text"
            class="reply-input"
            placeholder="输入回复内容..."
            @keyup.enter="handleReply"
          />
        </div>
      </div>
    </van-dialog>
  </div>
</template>

<style scoped>
.message-container {
  padding-bottom: 80px;
  background: #f5f5f5;
  min-height: 100vh;
}

/* 页面标题 */
.message-header {
  background: linear-gradient(135deg, #ff6b6b, #ff8e53);
  color: #fff;
  padding: 20px 16px;
  text-align: center;
}

.message-header h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

/* 会话列表 */
.conv-list {
  margin-top: 10px;
  background: #fff;
}

.conv-item {
  display: flex;
  align-items: center;
  padding: 12px 15px;
  border-bottom: 1px solid #f5f5f5;
  cursor: pointer;
  transition: background 0.3s;
}

.conv-item:active {
  background: #f5f5f5;
}

.conv-avatar {
  position: relative;
  width: 50px;
  height: 50px;
  flex-shrink: 0;
  margin-right: 12px;
}

.conv-avatar img {
  width: 100%;
  height: 100%;
  border-radius: 8px;
  object-fit: cover;
}

.conv-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  background: #ee0a24;
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.conv-info {
  flex: 1;
  min-width: 0;
}

.conv-row1, .conv-row2 {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.conv-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.conv-time {
  font-size: 11px;
  color: #999;
}

.conv-last {
  font-size: 13px;
  color: #666;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-right: 10px;
}

.conv-type {
  font-size: 10px;
  color: #ff6b6b;
  background: #fef6f6;
  padding: 1px 8px;
  border-radius: 8px;
  flex-shrink: 0;
}

.conv-arrow {
  color: #ccc;
  margin-left: 8px;
}

/* 消息卡片 - 兼容老版 */
.message-item {
  margin: 10px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.avatar-wrapper {
  position: relative;
  margin-right: 12px;
}

.msg-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
}

.msg-badge {
  position: absolute;
  top: -3px;
  right: -3px;
}

.title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.msg-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.msg-time {
  font-size: 12px;
  color: #999;
}

.msg-type {
  font-size: 11px;
  color: #ff6b6b;
  background: #fef6f6;
  padding: 2px 8px;
  border-radius: 10px;
}

.msg-content {
  font-size: 14px;
  color: #666;
  margin-top: 5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 200px;
}

/* 聊天弹窗 */
.chat-dialog {
  width: 90%;
  max-width: 360px;
}

.chat-content {
  padding: 15px;
  max-height: 400px;
  overflow-y: auto;
}

.chat-type-tag {
  text-align: center;
  font-size: 12px;
  color: #999;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.chat-history {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.chat-item {
  display: flex;
  justify-content: flex-start;
}

.chat-item.chat-self {
  justify-content: flex-end;
}

.chat-bubble {
  max-width: 75%;
  padding: 10px 14px;
  border-radius: 12px;
  background: #f0f0f0;
  position: relative;
}

.chat-self .chat-bubble {
  background: linear-gradient(135deg, #ff6b6b, #ff8e53);
  color: #fff;
}

.chat-text {
  font-size: 14px;
  line-height: 1.5;
  word-break: break-all;
}

.chat-time {
  display: block;
  font-size: 10px;
  color: #999;
  margin-top: 5px;
  text-align: right;
}

.chat-self .chat-time {
  color: rgba(255, 255, 255, 0.7);
}

.reply-input-wrap {
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.reply-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 20px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.reply-input:focus {
  border-color: #ff6b6b;
}
</style>
