<!--
  文件: Chat.vue
  对应: 消息聊天详情子页面
  组件: van-nav-bar, van-field, van-button, van-empty
  功能: 仿微信聊天界面，支持消息发送/撤回/已读
-->
<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useChatStore } from '../store/chat'
import { showConfirmDialog, showToast } from 'vant'

const route = useRoute()
const router = useRouter()
const chatStore = useChatStore()

const conversationId = computed(() => parseInt(route.params.id))
const conversation = computed(() => {
  return chatStore.conversations.find(c => c.id === conversationId.value)
})

const inputText = ref('')
const messageList = ref(null)
const messages = computed(() => chatStore.messages[conversationId.value] || [])

onMounted(() => {
  // 进入时标记已读
  chatStore.markRead(conversationId.value)
  scrollToBottom()
})

const scrollToBottom = async () => {
  await nextTick()
  if (messageList.value) {
    messageList.value.scrollTop = messageList.value.scrollHeight
  }
}

const handleSend = () => {
  if (!inputText.value.trim()) {
    showToast('请输入消息内容')
    return
  }
  chatStore.sendMessage(conversationId.value, inputText.value)
  inputText.value = ''
  scrollToBottom()
  // 模拟对方自动回复
  setTimeout(() => {
    const reply = '收到您的消息，我们会尽快处理～'
    chatStore.sendMessage(conversationId.value, reply)
    scrollToBottom()
  }, 1500)
}

const handleRecall = async (msg) => {
  if (!msg.isSelf) return
  try {
    await showConfirmDialog({ message: '确定要撤回这条消息吗？' })
    chatStore.recallMessage(conversationId.value, msg.id)
    showToast('消息已撤回')
  } catch (e) {}
}

const handleClear = async () => {
  try {
    await showConfirmDialog({ message: '确定要清空所有聊天记录吗？' })
    chatStore.clearMessages(conversationId.value)
    showToast('聊天记录已清空')
  } catch (e) {}
}

const goBack = () => {
  router.back()
}
</script>

<template>
  <div class="chat-page">
    <!-- 顶部导航 -->
    <div class="chat-nav">
      <div class="nav-left" @click="goBack">
        <van-icon name="arrow-left" size="20" />
      </div>
      <div class="nav-title">
        <span v-if="conversation">{{ conversation.name }}</span>
        <span v-else>聊天</span>
      </div>
      <div class="nav-right" @click="handleClear">
        <van-icon name="delete-o" size="20" />
      </div>
    </div>

    <!-- 消息列表 -->
    <div class="message-list" ref="messageList">
      <div v-if="messages.length === 0" class="empty-tip">
        <van-empty description="还没有消息，开始聊天吧～" />
      </div>
      <div 
        v-for="msg in messages" 
        :key="msg.id"
        :class="['msg-item', { 'msg-self': msg.isSelf }]"
        @longpress="handleRecall(msg)"
      >
        <div class="msg-avatar">
          <img 
            :src="msg.isSelf ? 'https://picsum.photos/40/40?random=20' : (conversation?.avatar || 'https://picsum.photos/40/40?random=10')" 
            alt="" 
          />
        </div>
        <div class="msg-content">
          <div class="msg-bubble">
            <span class="msg-text">{{ msg.content }}</span>
          </div>
          <div class="msg-meta">
            <span class="msg-time">{{ msg.time }}</span>
            <span v-if="msg.isSelf && msg.read" class="msg-read">已读</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部输入区 -->
    <div class="chat-input">
      <van-field
        v-model="inputText"
        placeholder="输入消息..."
        class="input-field"
        :border="false"
        @keyup.enter="handleSend"
      />
      <van-button 
        type="primary" 
        size="small" 
        @click="handleSend" 
        class="send-btn"
        :disabled="!inputText.trim()"
      >
        发送
      </van-button>
    </div>
  </div>
</template>

<style scoped>
.chat-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #ededed;
}

/* 顶部导航 */
.chat-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #fff;
  border-bottom: 1px solid #eee;
  z-index: 10;
}

.nav-left, .nav-right {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.nav-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

/* 消息列表 */
.message-list {
  flex: 1;
  overflow-y: auto;
  padding: 15px;
}

.empty-tip {
  padding-top: 50px;
}

.msg-item {
  display: flex;
  margin-bottom: 20px;
  align-items: flex-start;
}

.msg-self {
  flex-direction: row-reverse;
}

.msg-avatar {
  width: 40px;
  height: 40px;
  border-radius: 4px;
  overflow: hidden;
  flex-shrink: 0;
}

.msg-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.msg-content {
  max-width: 70%;
  margin: 0 10px;
}

.msg-bubble {
  padding: 10px 14px;
  background: #fff;
  border-radius: 4px;
  position: relative;
  word-break: break-word;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.msg-self .msg-bubble {
  background: #95ec69;
}

.msg-text {
  font-size: 15px;
  line-height: 1.5;
  color: #333;
}

.msg-meta {
  display: flex;
  gap: 5px;
  margin-top: 4px;
  font-size: 11px;
  color: #999;
}

.msg-self .msg-meta {
  justify-content: flex-end;
}

.msg-read {
  color: #5b8c00;
}

/* 底部输入区 */
.chat-input {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  background: #f7f7f7;
  border-top: 1px solid #e5e5e5;
  gap: 10px;
}

.input-field {
  flex: 1;
  background: #fff;
  border-radius: 4px;
  padding: 0;
}

.send-btn {
  flex-shrink: 0;
  border-radius: 4px;
  background: #07c160;
  border-color: #07c160;
}
</style>
