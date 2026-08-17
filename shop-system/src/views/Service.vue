<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'

const sessions = ref([
  { id: 1, userName: '小明', avatar: '', lastMessage: '您好，请问这件商品有货吗？', unread: 2, status: 'online', time: '10:30' },
  { id: 2, userName: '购物达人', avatar: '', lastMessage: '谢谢客服解答', unread: 0, status: 'offline', time: '昨天' },
  { id: 3, userName: '时尚女孩', avatar: '', lastMessage: '我想申请退货', unread: 1, status: 'online', time: '09:15' }
])

const currentSession = ref(null)
const messageInput = ref('')

const messages = ref([
  { id: 1, type: 'user', content: '您好，请问这件商品有货吗？', time: '10:25' },
  { id: 2, type: 'service', content: '您好！请问您问的是哪件商品呢？', time: '10:26' },
  { id: 3, type: 'user', content: '就是那件白色的休闲T恤', time: '10:27' },
  { id: 4, type: 'service', content: '好的，我帮您查一下库存...', time: '10:28' },
  { id: 5, type: 'service', content: '您好，白色T恤目前库存充足，您可以放心购买', time: '10:30' },
  { id: 6, type: 'user', content: '好的，谢谢！', time: '10:31' }
])

const selectSession = (session) => {
  currentSession.value = session
  session.unread = 0
}

const sendMessage = () => {
  if (!messageInput.value.trim()) {
    ElMessage.warning('请输入消息内容')
    return
  }
  messages.value.push({
    id: Date.now(),
    type: 'service',
    content: messageInput.value,
    time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  })
  messageInput.value = ''
}
</script>

<template>
  <div class="service-container">
    <div class="sidebar">
      <div class="sidebar-header">
        <span class="title">在线客服</span>
        <span class="online-count">在线 {{ sessions.filter(s => s.status === 'online').length }} 人</span>
      </div>
      <div class="session-list">
        <div 
          v-for="session in sessions" 
          :key="session.id"
          :class="['session-item', { active: currentSession?.id === session.id }]"
          @click="selectSession(session)"
        >
          <div class="session-avatar">
            <el-icon name="user" :size="20" />
            <span :class="['status-dot', session.status]"></span>
          </div>
          <div class="session-info">
            <div class="session-name">{{ session.userName }}</div>
            <div class="session-message">{{ session.lastMessage }}</div>
          </div>
          <div class="session-meta">
            <span class="session-time">{{ session.time }}</span>
            <span v-if="session.unread > 0" class="unread-badge">{{ session.unread }}</span>
          </div>
        </div>
      </div>
    </div>
    
    <div class="chat-area" v-if="currentSession">
      <div class="chat-header">
        <div class="chat-title">{{ currentSession.userName }}</div>
        <span :class="['status-text', currentSession.status]">{{ currentSession.status === 'online' ? '在线' : '离线' }}</span>
      </div>
      
      <div class="message-list">
        <div 
          v-for="msg in messages" 
          :key="msg.id"
          :class="['message-item', msg.type]"
        >
          <div class="message-content">{{ msg.content }}</div>
          <span class="message-time">{{ msg.time }}</span>
        </div>
      </div>
      
      <div class="chat-input">
        <el-input 
          v-model="messageInput" 
          placeholder="输入回复消息..." 
          @keyup.enter="sendMessage"
        />
        <el-button type="primary" @click="sendMessage">发送</el-button>
      </div>
    </div>
    
    <div class="empty-chat" v-else>
      <el-icon name="message-circle" :size="48" color="#ccc" />
      <span>请选择一个会话开始聊天</span>
    </div>
  </div>
</template>

<style scoped>
.service-container { display: flex; height: calc(100vh - 130px); }
.sidebar { width: 320px; background: #fff; border-right: 1px solid #eee; display: flex; flex-direction: column; }
.sidebar-header { padding: 15px; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; align-items: center; }
.title { font-size: 16px; font-weight: 600; color: #333; }
.online-count { font-size: 12px; color: #52c41a; }
.session-list { flex: 1; overflow-y: auto; }
.session-item { display: flex; align-items: center; padding: 12px; border-bottom: 1px solid #f5f5f5; cursor: pointer; transition: background 0.2s; }
.session-item:hover { background: #f8f9fa; }
.session-item.active { background: #e6f7ff; }
.session-avatar { position: relative; width: 44px; height: 44px; background: #f5f5f5; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
.status-dot { position: absolute; bottom: 2px; right: 2px; width: 12px; height: 12px; border-radius: 50%; border: 2px solid #fff; }
.status-dot.online { background: #52c41a; }
.status-dot.offline { background: #ccc; }
.session-info { flex: 1; margin-left: 12px; overflow: hidden; }
.session-name { font-size: 14px; font-weight: 500; color: #333; }
.session-message { font-size: 12px; color: #999; margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.session-meta { text-align: right; }
.session-time { font-size: 11px; color: #999; }
.unread-badge { display: inline-block; min-width: 18px; height: 18px; padding: 0 5px; background: #f5222d; color: #fff; font-size: 11px; border-radius: 9px; text-align: center; margin-top: 5px; }

.chat-area { flex: 1; display: flex; flex-direction: column; background: #f8f9fa; }
.chat-header { padding: 15px 20px; background: #fff; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; align-items: center; }
.chat-title { font-size: 16px; font-weight: 600; color: #333; }
.status-text { font-size: 12px; padding: 4px 12px; border-radius: 20px; }
.status-text.online { background: #f6ffed; color: #52c41a; }
.status-text.offline { background: #f5f5f5; color: #999; }
.message-list { flex: 1; padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 15px; }
.message-item { max-width: 70%; }
.message-item.user { align-self: flex-end; }
.message-item.service { align-self: flex-start; }
.message-content { padding: 10px 14px; border-radius: 18px; font-size: 14px; line-height: 1.5; }
.message-item.user .message-content { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #fff; border-radius: 18px 18px 4px 18px; }
.message-item.service .message-content { background: #fff; color: #333; border-radius: 18px 18px 18px 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
.message-time { display: block; font-size: 11px; color: #999; margin-top: 4px; }
.message-item.user .message-time { text-align: right; }
.message-item.service .message-time { text-align: left; }
.chat-input { padding: 15px; background: #fff; border-top: 1px solid #eee; display: flex; gap: 12px; }
.chat-input .el-input { flex: 1; }
.chat-input .el-button { width: 80px; }

.empty-chat { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; background: #f8f9fa; color: #999; }
.empty-chat span { margin-top: 15px; font-size: 14px; }
</style>
