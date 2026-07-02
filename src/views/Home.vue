<template>
  <TabBarLayout>
    <!-- Header -->
    <div class="header">
      <div class="header-title">智能旅游助手</div>
    </div>

    <!-- Info Banner -->
    <div class="info-banner">
      <van-icon name="info" size="16" />
      <span class="info-text">基于AI的智能景点介绍与行程规划系统</span>
    </div>

    <!-- Plan Your Trip Section -->
    <div class="plan-section">
      <div class="section-title">规划你的旅程</div>
      
      <van-field
        v-model="formData.destination"
        is-link
        readonly
        label="目的地"
        placeholder="请选择城市"
        @click="showCityPicker = true"
      />
      
      <van-field
        v-model="formData.budget"
        type="number"
        label="预算 (元)"
        placeholder="请输入预算金额"
      />
      
      <van-field
        v-model="formData.days"
        type="number"
        label="天数"
        placeholder="请输入天数"
      />
      
      <van-button type="primary" block round class="plan-btn" @click="handlePlan">
        开始规划
      </van-button>
    </div>

    <!-- Quick Entry Section -->
    <div class="quick-entry-section">
      <div class="section-title">快捷入口</div>
      <div class="quick-entry-grid">
        <div class="quick-entry-item" @click="$router.push('/chat')">
          <div class="entry-icon chat-icon">
            <van-icon name="chat-o" size="24" />
          </div>
          <span class="entry-text">AI 对话</span>
        </div>
        <div class="quick-entry-item" @click="$router.push('/my')">
          <div class="entry-icon my-icon">
            <van-icon name="user-o" size="24" />
          </div>
          <span class="entry-text">我的</span>
        </div>
      </div>
    </div>

    <!-- Popular Destinations Section -->
    <div class="popular-section">
      <div class="section-title">热门目的地</div>
      <div class="city-grid">
        <van-button
          v-for="city in popularCities"
          :key="city"
          plain
          size="small"
          class="city-btn"
          @click="selectCity(city)"
        >
          {{ city }}
        </van-button>
      </div>
    </div>

    <!-- City Picker Popup -->
    <van-popup v-model:show="showCityPicker" position="bottom">
      <van-picker
        :columns="cities"
        @confirm="onCityConfirm"
        @cancel="showCityPicker = false"
      />
    </van-popup>

  </TabBarLayout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import TabBarLayout from '../components/TabBarLayout.vue'

const router = useRouter()
const showCityPicker = ref(false)

const formData = ref({
  destination: '',
  budget: '',
  days: ''
})

const cities = ['北京', '上海', '广州', '深圳', '成都', '杭州', '西安', '重庆']
const popularCities = cities

const onCityConfirm = ({ selectedOptions }) => {
  formData.value.destination = selectedOptions[0].text
  showCityPicker.value = false
}

const selectCity = (city) => {
  formData.value.destination = city
}

const handlePlan = () => {
  if (!formData.value.destination) {
    alert('请选择目的地')
    return
  }
  if (!formData.value.budget) {
    alert('请输入预算')
    return
  }
  if (!formData.value.days) {
    alert('请输入天数')
    return
  }
  router.push({
    path: '/itinerary',
    query: {
      destination: formData.value.destination,
      budget: formData.value.budget,
      days: formData.value.days
    }
  })
}

</script>

<style scoped>
.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px 16px;
  color: white;
}

.header-title {
  font-size: 20px;
  font-weight: 600;
}

.info-banner {
  background-color: #fff7e6;
  border: 1px solid #ffd591;
  border-radius: 8px;
  padding: 12px 16px;
  margin: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.info-text {
  font-size: 13px;
  color: #fa8c16;
}

.plan-section,
.quick-entry-section,
.popular-section {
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

.plan-btn {
  margin-top: 16px;
  height: 44px;
  font-size: 16px;
}

.quick-entry-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.quick-entry-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px;
  background-color: #f7f8fa;
  border-radius: 8px;
  cursor: pointer;
}

.entry-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chat-icon {
  background-color: #e6f7ff;
  color: #1890ff;
}

.my-icon {
  background-color: #fff0f6;
  color: #eb2f96;
}

.entry-text {
  font-size: 14px;
  color: #333;
}

.city-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.city-btn {
  border-radius: 8px;
}
</style>
