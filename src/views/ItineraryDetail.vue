<template>
  <div class="itinerary-detail-container">
    <!-- Header -->
    <van-nav-bar
      :title="`${destination}行程规划`"
      left-arrow
      @click-left="$router.back()"
    />

    <!-- Trip Summary -->
    <div class="trip-summary">
      <div class="trip-title">{{ destination }}·{{ days }}天行程</div>
      <div class="trip-budget">预算: {{ budget }}元</div>
    </div>

    <!-- Day Itineraries -->
    <div class="itinerary-section">
      <van-collapse v-model="activeNames">
        <van-collapse-item
          v-for="(day, index) in itineraryData"
          :key="index"
          :title="`第${index + 1}天`"
          :name="index"
        >
          <div class="day-content">
            <div
              v-for="(schedule, timeIndex) in day.schedules"
              :key="timeIndex"
              class="schedule-item"
            >
              <div class="time-badge">{{ schedule.time }}</div>
              <div class="schedule-details">
                <div class="schedule-title">{{ schedule.title }}</div>
                <div class="schedule-info">
                  <span class="duration">{{ schedule.duration }}</span>
                  <span v-if="schedule.price" class="price">{{ schedule.price }}</span>
                </div>
                <div class="schedule-desc">{{ schedule.description }}</div>
                <div v-if="schedule.transport" class="transport-info">
                  <van-icon name="logistics" size="14" />
                  {{ schedule.transport }}
                </div>
              </div>
            </div>
          </div>
        </van-collapse-item>
      </van-collapse>
    </div>

    <!-- Budget Breakdown -->
    <div class="budget-section">
      <div class="section-title">预算明细</div>
      <div class="budget-list">
        <div class="budget-item">
          <span class="budget-label">住宿</span>
          <span class="budget-value">¥{{ budgetDetails.accommodation }}</span>
        </div>
        <div class="budget-item">
          <span class="budget-label">餐饮</span>
          <span class="budget-value">¥{{ budgetDetails.catering }}</span>
        </div>
        <div class="budget-item">
          <span class="budget-label">交通</span>
          <span class="budget-value">¥{{ budgetDetails.transportation }}</span>
        </div>
        <div class="budget-item">
          <span class="budget-label">门票</span>
          <span class="budget-value">¥{{ budgetDetails.tickets }}</span>
        </div>
        <div class="budget-item">
          <span class="budget-label">其他</span>
          <span class="budget-value">¥{{ budgetDetails.other }}</span>
        </div>
        <van-divider />
        <div class="budget-item total">
          <span class="budget-label">总计</span>
          <span class="budget-value">¥{{ budget }}</span>
        </div>
      </div>
    </div>

    <!-- Warm Tips -->
    <div class="tips-section">
      <div class="section-title">温馨提示</div>
      <div class="tips-list">
        <div
          v-for="(tip, index) in warmTips"
          :key="index"
          class="tip-item"
        >
          <van-icon name="info-o" size="16" color="#ff976a" />
          <span class="tip-text">{{ tip }}</span>
        </div>
      </div>
    </div>

    <!-- AI Assistant Button -->
    <div class="ai-button-section">
      <van-button
        type="primary"
        block
        round
        size="large"
        @click="consultAI"
      >
        咨询 AI 助手
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const destination = ref(route.query.destination || '北京')
const days = ref(route.query.days || 2)
const budget = ref(route.query.budget || 5000)

const activeNames = ref([0])

const itineraryData = ref([
  {
    schedules: [
      {
        time: '上午',
        title: '天安门广场 & 故宫',
        duration: '3-4小时',
        price: '旺季60元/淡季40元',
        description: '参观世界上最大的城市广场和明清两代的皇家宫殿，感受中华文明的博大精深。',
        transport: '地铁1号线天安门东站'
      },
      {
        time: '下午',
        title: '景山公园',
        duration: '1-2小时',
        price: '门票2元',
        description: '从故宫步行可达，登顶可俯瞰故宫全景，是拍摄故宫的最佳地点。',
        transport: '步行'
      },
      {
        time: '晚上',
        title: '王府井大街 & 全聚德烤鸭',
        duration: '2-3小时',
        price: '人均150元',
        description: '体验北京最繁华的商业街，品尝正宗的北京烤鸭。',
        transport: '公交或地铁'
      }
    ]
  },
  {
    schedules: [
      {
        time: '上午',
        title: '八达岭长城',
        duration: '4-5小时',
        price: '门票40元',
        description: '登临万里长城，感受中华民族的伟大工程，领略壮丽的山川风光。',
        transport: '公交877路或旅游专线'
      },
      {
        time: '下午',
        title: '鸟巢 & 水立方',
        duration: '2-3小时',
        price: '门票50元',
        description: '参观2008年北京奥运会主场馆，感受现代建筑的魅力。',
        transport: '地铁8号线'
      },
      {
        time: '晚上',
        title: '什刹海 & 南锣鼓巷',
        duration: '2-3小时',
        price: '免费',
        description: '漫步老北京胡同，体验传统的北京文化，品尝特色小吃。',
        transport: '地铁6号线或8号线'
      }
    ]
  }
])

const budgetDetails = computed(() => {
  const total = parseInt(budget.value)
  return {
    accommodation: Math.round(total * 0.24),
    catering: Math.round(total * 0.2),
    transportation: Math.round(total * 0.16),
    tickets: Math.round(total * 0.1),
    other: Math.round(total * 0.3)
  }
})

const warmTips = ref([
  '故宫门票需提前在官网预约，建议提前7天预订',
  '游览长城建议穿舒适的运动鞋，携带足够的水',
  '北京地铁发达，建议下载"亿通行"APP方便出行',
  '春秋季节温差较大，注意携带合适的衣物'
])

const consultAI = () => {
  router.push('/chat')
}
</script>

<style scoped>
.itinerary-detail-container {
  min-height: 100vh;
  background-color: #f7f8fa;
  padding-bottom: 70px;
}

.trip-summary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px 16px;
  color: white;
}

.trip-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
}

.trip-budget {
  font-size: 14px;
  opacity: 0.9;
}

.itinerary-section,
.budget-section,
.tips-section {
  background: white;
  margin: 16px;
  padding: 16px;
  border-radius: 12px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
}

.day-content {
  padding: 8px 0;
}

.schedule-item {
  display: flex;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}

.schedule-item:last-child {
  border-bottom: none;
}

.time-badge {
  flex-shrink: 0;
  width: 60px;
  height: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-size: 12px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.schedule-details {
  flex: 1;
}

.schedule-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.schedule-info {
  display: flex;
  gap: 12px;
  margin-bottom: 4px;
}

.duration {
  font-size: 12px;
  color: #666;
}

.price {
  font-size: 12px;
  color: #ff976a;
}

.schedule-desc {
  font-size: 13px;
  color: #666;
  line-height: 1.5;
  margin-bottom: 4px;
}

.transport-info {
  font-size: 12px;
  color: #1890ff;
  display: flex;
  align-items: center;
  gap: 4px;
}

.budget-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.budget-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.budget-label {
  font-size: 14px;
  color: #666;
}

.budget-value {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.budget-item.total .budget-label {
  font-weight: 600;
  color: #333;
}

.budget-item.total .budget-value {
  font-size: 16px;
  font-weight: 600;
  color: #ff976a;
}

.tips-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tip-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px;
  background-color: #fff7e6;
  border-radius: 8px;
}

.tip-text {
  font-size: 13px;
  color: #666;
  line-height: 1.5;
  flex: 1;
}

.ai-button-section {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px 16px;
  background: white;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
}

.ai-button-section .van-button {
  height: 44px;
  font-size: 16px;
}
</style>
