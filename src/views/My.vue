<template>
  <TabBarLayout>
    <!-- Header -->
    <div class="header">
      <div class="user-info">
        <div class="avatar">
          <van-icon name="user-o" size="32" />
        </div>
        <div class="user-details">
          <div class="username">游客</div>
          <div class="user-desc">登录后享受更多服务</div>
        </div>
      </div>
    </div>

    <!-- Menu List -->
    <div class="menu-section">
      <van-cell-group>
        <van-cell title="我的行程" is-link icon="calendar-o" />
        <van-cell title="收藏的景点" is-link icon="star-o" />
        <van-cell title="历史记录" is-link icon="clock-o" />
        <van-cell title="设置" is-link icon="setting-o" />
      </van-cell-group>
    </div>

  </TabBarLayout>
</template>

<script setup>
import TabBarLayout from '../components/TabBarLayout.vue'
</script>

<style scoped>
.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 30px 16px;
  color: white;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.avatar {
  width: 64px;
  height: 64px;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-details {
  flex: 1;
}

.username {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 4px;
}

.user-desc {
  font-size: 14px;
  opacity: 0.8;
}

.menu-section {
  margin: 16px;
  border-radius: 12px;
  overflow: hidden;
}
</style>
