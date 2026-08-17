﻿﻿﻿﻿﻿<script setup>
defineProps({
  icon: {
    type: String,
    default: 'search'
  },
  text: {
    type: String,
    default: '暂无数据'
  },
  buttonText: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['buttonClick'])

const handleClick = () => {
  emit('buttonClick')
}
</script>

<template>
  <div class="empty-state">
    <van-icon :name="icon" size="60" color="#ccc" />
    <div class="empty-text">{{ text }}</div>
    <van-button 
      v-if="buttonText" 
      type="primary" 
      size="small" 
      @click="handleClick"
    >
      {{ buttonText }}
    </van-button>
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
}

.empty-text {
  font-size: 14px;
  color: #999;
  margin-top: 15px;
}

.empty-state .van-button {
  margin-top: 20px;
}
</style>
