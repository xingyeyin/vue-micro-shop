import { defineStore } from 'pinia'
import { ref, reactive } from 'vue'

// 聊天状态管理
export const useChatStore = defineStore('chat', () => {
  const conversations = ref([
    {
      id: 1,
      type: 'shop',
      name: '官方店铺',
      avatar: 'https://picsum.photos/60/60?random=10',
      lastMessage: '您的订单已发货',
      time: '10:30',
      unread: 2
    },
    {
      id: 2,
      type: 'service',
      name: '在线客服',
      avatar: 'https://picsum.photos/60/60?random=11',
      lastMessage: '请问有什么可以帮您？',
      time: '09:15',
      unread: 1
    },
    {
      id: 3,
      type: 'system',
      name: '系统通知',
      avatar: 'https://picsum.photos/60/60?random=12',
      lastMessage: '优惠券已发放',
      time: '昨天',
      unread: 0
    }
  ])

  const messages = reactive({
    1: [
      { id: 1, content: '您的订单已于今天上午10点发货', isSelf: false, time: '10:30', read: true },
      { id: 2, content: '预计3天内送达，请注意查收', isSelf: false, time: '10:31', read: true },
      { id: 3, content: '好的，谢谢', isSelf: true, time: '10:32', read: true }
    ],
    2: [
      { id: 1, content: '您好，欢迎来到客服中心', isSelf: false, time: '09:10', read: true },
      { id: 2, content: '请问有什么可以帮您？', isSelf: false, time: '09:15', read: true }
    ],
    3: [
      { id: 1, content: '恭喜！您已获得新用户专享优惠券', isSelf: false, time: '昨天', read: true }
    ]
  })

  const sendMessage = (conversationId, content) => {
    if (!content.trim()) return
    const now = new Date()
    const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
    const newMsg = {
      id: Date.now(),
      content,
      isSelf: true,
      time,
      read: false
    }
    if (!messages[conversationId]) {
      messages[conversationId] = []
    }
    messages[conversationId].push(newMsg)
    updateLastMessage(conversationId, content, time)
  }

  const recallMessage = (conversationId, messageId) => {
    if (messages[conversationId]) {
      const idx = messages[conversationId].findIndex(m => m.id === messageId)
      if (idx > -1) {
        messages[conversationId][idx].recalled = true
        messages[conversationId][idx].content = '此消息已撤回'
      }
    }
  }

  const clearMessages = (conversationId) => {
    if (messages[conversationId]) {
      messages[conversationId] = []
    }
  }

  const markRead = (conversationId) => {
    const conv = conversations.value.find(c => c.id === conversationId)
    if (conv) conv.unread = 0
    if (messages[conversationId]) {
      messages[conversationId].forEach(m => m.read = true)
    }
  }

  const updateLastMessage = (conversationId, content, time) => {
    const conv = conversations.value.find(c => c.id === conversationId)
    if (conv) {
      conv.lastMessage = content
      conv.time = time
    }
  }

  return {
    conversations,
    messages,
    sendMessage,
    recallMessage,
    clearMessages,
    markRead
  }
})
