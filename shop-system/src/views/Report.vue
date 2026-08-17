<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

const lineChart = ref(null)
const barChart = ref(null)
const pieChart = ref(null)
const doughnutChart = ref(null)

const reportData = {
  totalOrders: 1256,
  totalSales: 358690.50,
  avgOrderValue: 285.60,
  conversionRate: 3.2
}

onMounted(() => {
  initCharts()
})

const initCharts = () => {
  initLineChart()
  initBarChart()
  initPieChart()
  initDoughnutChart()
}

const initLineChart = () => {
  const chart = echarts.init(lineChart.value)
  const option = {
    title: {
      text: '📈 月度销售额趋势',
      left: 'center',
      textStyle: { fontSize: 14, fontWeight: '600', color: '#333' }
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: '#667eea',
      borderWidth: 2,
      textStyle: { color: '#333' }
    },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
      axisLine: { lineStyle: { color: '#e8e8e8' } },
      axisLabel: { color: '#666' }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      splitLine: { lineStyle: { color: '#f0f0f0' } },
      axisLabel: { color: '#666' }
    },
    series: [{
      name: '销售额',
      type: 'line',
      data: [45000, 52000, 68000, 58000, 72000, 63690.5],
      smooth: true,
      lineStyle: { width: 3, color: '#667eea' },
      itemStyle: { color: '#667eea' },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(102, 126, 234, 0.3)' },
          { offset: 1, color: 'rgba(102, 126, 234, 0.05)' }
        ])
      }
    }]
  }
  chart.setOption(option)
  window.addEventListener('resize', () => chart.resize())
}

const initBarChart = () => {
  const chart = echarts.init(barChart.value)
  const option = {
    title: {
      text: '📊 分类销量对比',
      left: 'center',
      textStyle: { fontSize: 14, fontWeight: '600', color: '#333' }
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: '#4ecdc4',
      borderWidth: 2,
      textStyle: { color: '#333' }
    },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: ['女装', '男装', '鞋靴', '箱包', '配饰', '数码'],
      axisLine: { lineStyle: { color: '#e8e8e8' } },
      axisLabel: { color: '#666' }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      splitLine: { lineStyle: { color: '#f0f0f0' } },
      axisLabel: { color: '#666' }
    },
    series: [{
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
    }]
  }
  chart.setOption(option)
  window.addEventListener('resize', () => chart.resize())
}

const initPieChart = () => {
  const chart = echarts.init(pieChart.value)
  const option = {
    title: {
      text: '🥧 订单状态分布',
      left: 'center',
      textStyle: { fontSize: 14, fontWeight: '600', color: '#333' }
    },
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: '#ff6b6b',
      borderWidth: 2,
      textStyle: { color: '#333' }
    },
    legend: {
      bottom: '5%',
      data: ['待付款', '已发货', '已完成']
    },
    series: [{
      name: '订单状态',
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 10,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: { show: false, position: 'center' },
      emphasis: {
        label: { show: true, fontSize: 20, fontWeight: 'bold' }
      },
      labelLine: { show: false },
      data: [
        { value: 320, name: '待付款', itemStyle: { color: '#ffc107' } },
        { value: 450, name: '已发货', itemStyle: { color: '#1890ff' } },
        { value: 486, name: '已完成', itemStyle: { color: '#52c41a' } }
      ]
    }]
  }
  chart.setOption(option)
  window.addEventListener('resize', () => chart.resize())
}

const initDoughnutChart = () => {
  const chart = echarts.init(doughnutChart.value)
  const option = {
    title: {
      text: '🎯 流量来源分析',
      left: 'center',
      textStyle: { fontSize: 14, fontWeight: '600', color: '#333' }
    },
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: '#764ba2',
      borderWidth: 2,
      textStyle: { color: '#333' }
    },
    legend: {
      bottom: '5%',
      data: ['首页', '搜索', '分类', '详情', '活动']
    },
    series: [{
      name: '流量来源',
      type: 'pie',
      radius: ['45%', '70%'],
      center: ['50%', '50%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 6,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: { show: false },
      emphasis: {
        label: { show: true, fontSize: 16, fontWeight: 'bold' }
      },
      labelLine: { show: false },
      data: [
        { value: 35, name: '首页', itemStyle: { color: '#667eea' } },
        { value: 25, name: '搜索', itemStyle: { color: '#4ecdc4' } },
        { value: 18, name: '分类', itemStyle: { color: '#ffe66d' } },
        { value: 15, name: '详情', itemStyle: { color: '#ff6b6b' } },
        { value: 7, name: '活动', itemStyle: { color: '#a8e6cf' } }
      ]
    }]
  }
  chart.setOption(option)
  window.addEventListener('resize', () => chart.resize())
}

const exportReport = () => {
  alert('报表导出功能开发中')
}

onUnmounted(() => {
  window.removeEventListener('resize', () => {})
})
</script>

<template>
  <div class="report-container">
    <el-card>
      <div class="card-header">
        <span class="title">数据报表</span>
        <el-button type="primary" @click="exportReport">
          <i class="el-icon-download"></i>
          导出报表
        </el-button>
      </div>

      <div class="summary-cards">
        <div class="summary-card">
          <div class="card-icon" style="background: linear-gradient(135deg, #667eea, #764ba2)">📦</div>
          <div class="card-content">
            <div class="card-value">{{ reportData.totalOrders }}</div>
            <div class="card-label">总订单数</div>
          </div>
          <div class="card-trend up">+12.5%</div>
        </div>
        <div class="summary-card">
          <div class="card-icon" style="background: linear-gradient(135deg, #4ecdc4, #44a08d)">💰</div>
          <div class="card-content">
            <div class="card-value">¥{{ reportData.totalSales.toFixed(2) }}</div>
            <div class="card-label">总销售额</div>
          </div>
          <div class="card-trend up">+15.3%</div>
        </div>
        <div class="summary-card">
          <div class="card-icon" style="background: linear-gradient(135deg, #ffe66d, #f0c239)">📊</div>
          <div class="card-content">
            <div class="card-value">¥{{ reportData.avgOrderValue.toFixed(2) }}</div>
            <div class="card-label">客单价</div>
          </div>
          <div class="card-trend up">+8.1%</div>
        </div>
        <div class="summary-card">
          <div class="card-icon" style="background: linear-gradient(135deg, #ff6b6b, #ff8e53)">🎯</div>
          <div class="card-content">
            <div class="card-value">{{ reportData.conversionRate }}%</div>
            <div class="card-label">转化率</div>
          </div>
          <div class="card-trend up">+2.4%</div>
        </div>
      </div>

      <div class="charts-row">
        <el-card class="chart-card">
          <div ref="lineChart" class="chart"></div>
        </el-card>
        <el-card class="chart-card">
          <div ref="barChart" class="chart"></div>
        </el-card>
      </div>

      <div class="charts-row">
        <el-card class="chart-card">
          <div ref="pieChart" class="chart"></div>
        </el-card>
        <el-card class="chart-card">
          <div ref="doughnutChart" class="chart"></div>
        </el-card>
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.report-container {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.summary-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 25px;
}

.summary-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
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

.card-content {
  flex: 1;
}

.card-value {
  font-size: 22px;
  font-weight: 700;
  color: #333;
}

.card-label {
  font-size: 13px;
  color: #999;
  margin-top: 3px;
}

.card-trend {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 20px;
}

.card-trend.up {
  background: #e8f5e9;
  color: #4caf50;
}

.charts-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.chart-card {
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.chart-card :deep(.el-card__body) {
  padding: 15px;
}

.chart {
  width: 100%;
  height: 280px;
}

@media (max-width: 1200px) {
  .summary-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .charts-row {
    grid-template-columns: 1fr;
  }
}
</style>