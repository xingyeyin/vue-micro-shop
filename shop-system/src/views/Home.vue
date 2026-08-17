<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import * as echarts from 'echarts'

const router = useRouter()

const cardData = [
  { title: '今日订单', value: '256', icon: '📦', color: '#667eea', change: '+12.5%' },
  { title: '商品总数', value: '1,234', icon: '🛍️', color: '#4ecdc4', change: '+5.2%' },
  { title: '活跃用户', value: '3,567', icon: '👥', color: '#ffe66d', change: '+8.1%' },
  { title: '今日销售额', value: '¥12,345', icon: '💰', color: '#ff6b6b', change: '+15.3%' }
]

const lineChart = ref(null)
const barChart = ref(null)

onMounted(() => {
  initLineChart()
  initBarChart()
})

const initLineChart = () => {
  const chart = echarts.init(lineChart.value)
  let lineChartInstance = chart
  const option = {
    title: {
      text: '📈 订单趋势',
      left: 'center',
      textStyle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333'
      }
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#667eea',
      borderWidth: 2,
      textStyle: {
        color: '#333'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      axisLine: {
        lineStyle: { color: '#e8e8e8' }
      },
      axisLabel: {
        color: '#666'
      }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      splitLine: {
        lineStyle: { color: '#f0f0f0' }
      },
      axisLabel: {
        color: '#666'
      }
    },
    series: [
      {
        name: '订单数',
        type: 'line',
        data: [820, 932, 901, 1234, 1290, 1330, 1520],
        smooth: true,
        lineStyle: {
          width: 3,
          color: '#667eea'
        },
        itemStyle: {
          color: '#667eea'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(102, 126, 234, 0.3)' },
            { offset: 1, color: 'rgba(102, 126, 234, 0.05)' }
          ])
        }
      }
    ]
  }
  chart.setOption(option)
  window.addEventListener('resize', () => lineChartInstance.resize())
}

const initBarChart = () => {
  const chart = echarts.init(barChart.value)
  let barChartInstance = chart
  const option = {
    title: {
      text: '📊 分类销量',
      left: 'center',
      textStyle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333'
      }
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#4ecdc4',
      borderWidth: 2,
      textStyle: {
        color: '#333'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: ['女装', '男装', '鞋靴', '箱包', '配饰', '数码'],
      axisLine: {
        lineStyle: { color: '#e8e8e8' }
      },
      axisLabel: {
        color: '#666'
      }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      splitLine: {
        lineStyle: { color: '#f0f0f0' }
      },
      axisLabel: {
        color: '#666'
      }
    },
    series: [
      {
        name: '销量',
        type: 'bar',
        data: [320, 280, 250, 180, 150, 200],
        barWidth: '40%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#4ecdc4' },
            { offset: 1, color: '#44a08d' }
          ]),
          borderRadius: [8, 8, 0, 0]
        }
      }
    ]
  }
  chart.setOption(option)
  window.addEventListener('resize', () => barChartInstance.resize())
}

const cleanupCharts = () => {
  window.removeEventListener('resize', () => {})
}

const showReport = () => {
  router.push('/report')
}

const handleOrders = () => {
  router.push('/order')
}

const goAddProduct = () => {
  router.push('/product?add=true')
}

onMounted(() => {
  initLineChart()
  initBarChart()
})

onUnmounted(() => {
  cleanupCharts()
})
</script>

<template>
  <div class="home-container">
    <div class="welcome-header">
      <div class="welcome-text">
        <h2>👋 欢迎回来！</h2>
        <p>祝您今天工作顺利</p>
      </div>
      <div class="date-display">{{ new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }) }}</div>
    </div>

    <div class="cards">
      <div v-for="card in cardData" :key="card.title" class="card-item">
        <div class="card-icon" :style="{ background: card.color }">
          {{ card.icon }}
        </div>
        <div class="card-info">
          <span class="card-value">{{ card.value }}</span>
          <span class="card-title">{{ card.title }}</span>
        </div>
        <div class="card-change" :class="card.change.startsWith('+') ? 'up' : 'down'">
          {{ card.change }}
        </div>
      </div>
    </div>

    <div class="charts">
      <el-card class="chart-card">
        <div ref="lineChart" class="chart"></div>
      </el-card>
      <el-card class="chart-card">
        <div ref="barChart" class="chart"></div>
      </el-card>
    </div>

    <div class="quick-actions">
      <div class="section-title">⚡ 快捷操作</div>
      <div class="action-grid">
        <div class="action-item" @click="goAddProduct">
          <div class="action-icon" style="background: linear-gradient(135deg, #667eea, #764ba2)">➕</div>
          <span>添加商品</span>
        </div>
        <div class="action-item" @click="router.push('/category')">
          <div class="action-icon" style="background: linear-gradient(135deg, #4ecdc4, #44a08d)">📝</div>
          <span>编辑分类</span>
        </div>
        <div class="action-item" @click="showReport">
          <div class="action-icon" style="background: linear-gradient(135deg, #ffe66d, #f0c239)">📊</div>
          <span>查看报表</span>
        </div>
        <div class="action-item" @click="handleOrders">
          <div class="action-icon" style="background: linear-gradient(135deg, #ff6b6b, #ff8e53)">🛒</div>
          <span>处理订单</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-container {
  padding: 0;
}

.welcome-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  margin-bottom: 25px;
  color: #fff;
}

.welcome-text h2 {
  margin: 0 0 5px 0;
  font-size: 24px;
  font-weight: 700;
}

.welcome-text p {
  margin: 0;
  font-size: 14px;
  opacity: 0.9;
}

.date-display {
  font-size: 13px;
  opacity: 0.9;
}

.cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 25px;
}

.card-item {
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.card-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.card-icon {
  width: 55px;
  height: 55px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  flex-shrink: 0;
}

.card-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.card-value {
  font-size: 22px;
  font-weight: 700;
  color: #333;
}

.card-title {
  font-size: 13px;
  color: #999;
  margin-top: 3px;
}

.card-change {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 20px;
}

.card-change.up {
  background: #e8f5e9;
  color: #4caf50;
}

.card-change.down {
  background: #ffebee;
  color: #f44336;
}

.charts {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 25px;
}

.chart-card {
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.chart-card :deep(.el-card__body) {
  padding: 20px;
}

.chart {
  width: 100%;
  height: 300px;
}

.quick-actions {
  background: #fff;
  border-radius: 16px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 18px;
  font-weight: 700;
  color: #333;
  margin-bottom: 20px;
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-item:hover {
  transform: translateY(-3px);
  background: #f0f0f5;
}

.action-icon {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.action-item span {
  font-size: 13px;
  color: #666;
}

/* 响应式 */
@media (max-width: 1200px) {
  .cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .charts {
    grid-template-columns: 1fr;
  }
  
  .action-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
