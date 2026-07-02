<template>
  <TabBarLayout>
    <!-- Header -->
    <van-nav-bar title="AI 旅游助手" left-arrow @click-left="$router.back()" />

    <!-- Chat Content -->
    <div class="chat-content" ref="chatContent">
      <div v-if="messages.length === 0" class="welcome-section">
        <div class="welcome-icon">
          <van-icon name="notes-o" size="48" />
        </div>
        <div class="welcome-text">开始和AI助手对话吧!</div>
      </div>

      <!-- Common Questions -->
      <div v-if="messages.length === 0" class="questions-section">
        <div class="questions-title">常见问题</div>
        <div class="questions-list">
          <van-button
            v-for="(question, index) in commonQuestions"
            :key="index"
            plain
            size="small"
            class="question-btn"
            @click="sendQuestion(question)"
          >
            {{ question }}
          </van-button>
        </div>
      </div>

      <!-- Message List -->
      <div v-if="messages.length > 0" class="message-list">
        <div
          v-for="(msg, index) in messages"
          :key="index"
          :class="['message-item', msg.role === 'user' ? 'user-message' : 'ai-message']"
        >
          <div class="message-bubble">
            <div class="message-text">{{ msg.content }}</div>
          </div>
        </div>
        <div v-if="isLoading" class="message-item ai-message">
          <div class="message-bubble loading">
            <van-loading size="16" />
          </div>
        </div>
      </div>
    </div>

    <!-- Input Area -->
    <div class="input-area">
      <van-field
        v-model="inputMessage"
        placeholder="输入您的问题..."
        class="message-input"
        :disabled="isLoading"
      >
        <template #button>
          <van-button size="small" type="primary" @click="sendMessage" :loading="isLoading">
            发送
          </van-button>
        </template>
      </van-field>
    </div>

  </TabBarLayout>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import TabBarLayout from '../components/TabBarLayout.vue'

const router = useRouter()
const inputMessage = ref('')
const messages = ref([])
const isLoading = ref(false)
const chatContent = ref(null)
let currentAIMessage = ''

const commonQuestions = [
  '北京有哪些必去的景点?',
  '上海美食推荐',
  '成都三日游攻略',
  '如何选择旅行保险?'
]

const scrollToBottom = () => {
  nextTick(() => {
    if (chatContent.value) {
      chatContent.value.scrollTop = chatContent.value.scrollHeight
    }
  })
}

const sendQuestion = (question) => {
  inputMessage.value = question
  sendMessage()
}

const sendMessage = async () => {
  if (!inputMessage.value.trim() || isLoading.value) {
    return
  }

  const userMessage = inputMessage.value.trim()
  messages.value.push({ role: 'user', content: userMessage })
  inputMessage.value = ''
  isLoading.value = true
  currentAIMessage = ''
  scrollToBottom()

  try {
    const response = await fetch('/api/travel/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: userMessage })
    })

    if (!response.ok) {
      throw new Error('Network response was not ok')
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    while (true) {
      const { done, value } = await reader.read()
      if (done) {
        isLoading.value = false
        scrollToBottom()
        break
      }

      const chunk = decoder.decode(value)
      const lines = chunk.split('\n')
      console.log(lines)
      for (const line of lines) {
        if (line.startsWith('data:')) {
          const data = line.slice(5)
          if (!data) continue

          try {
            const parsed = JSON.parse(data)
            if (parsed.done) {
              isLoading.value = false
              scrollToBottom()
              return
            }
            if (parsed.type === 'chunk' && parsed.content) {
              currentAIMessage += parsed.content
              const lastMsg = messages.value[messages.value.length - 1]
              if (lastMsg && lastMsg.role === 'ai') {
                lastMsg.content = currentAIMessage
              } else {
                messages.value.push({ role: 'ai', content: currentAIMessage })
              }
              scrollToBottom()
            }
          } catch (e) {
            console.error('Parse error:', e)
          }
        }
      }
    }
  } catch (error) {
    console.error('SSE error:', error)
    isLoading.value = false
    messages.value.push({ role: 'ai', content: '连接失败，请稍后重试' })
    scrollToBottom()
  }
}

</script>

<style scoped>
.chat-content {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
}

.welcome-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 0;
}

.welcome-icon {
  width: 80px;
  height: 80px;
  background-color: #e6f7ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1890ff;
  margin-bottom: 16px;
}

.welcome-text {
  font-size: 16px;
  color: #666;
}

.questions-section {
  margin-top: 24px;
}

.questions-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
}

.questions-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.question-btn {
  width: 100%;
  height: auto;
  padding: 12px 16px;
  text-align: left;
  white-space: normal;
  line-height: 1.5;
}

.message-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.message-item {
  display: flex;
  width: 100%;
}

.user-message {
  justify-content: flex-end;
}

.ai-message {
  justify-content: flex-start;
}

.message-bubble {
  max-width: 80%;
  padding: 12px 16px;
  border-radius: 12px;
  word-wrap: break-word;
}

.user-message .message-bubble {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.ai-message .message-bubble {
  background: white;
  color: #333;
  border: 1px solid #eee;
}

.message-bubble.loading {
  padding: 8px 12px;
}

.message-text {
  line-height: 1.5;
  white-space: pre-wrap;
}

.input-area {
  background: white;
  padding: 12px 16px;
  border-top: 1px solid #eee;
}

.message-input {
  background-color: #f7f8fa;
  border-radius: 20px;
  padding: 8px 16px;
}
</style>
