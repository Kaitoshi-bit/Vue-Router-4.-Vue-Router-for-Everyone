<template>
  <v-container class="pa-6">
    <div class="d-flex align-center mb-6">
      <v-icon icon="mdi-chart-box" size="36" color="primary" class="mr-3" />
      <div>
        <h1 class="text-h4 font-weight-bold">Статистика</h1>
        <p class="text-subtitle-1 text-grey">Аналитика ваших задач</p>
      </div>
    </div>

    <v-row>
      <v-col v-for="stat in stats" :key="stat.title" cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text class="text-center pa-4">
            <div class="stat-value" :style="{ color: stat.colorHex }">
              {{ stat.value }}
            </div>
            <div class="stat-title">{{ stat.title }}</div>
            <v-progress-linear
              :model-value="stat.percentage"
              :color="stat.color"
              height="8"
              rounded
              class="mt-3"
            />
            <div class="stat-percentage mt-2">{{ stat.percentage }}%</div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12" md="6">
        <v-card elevation="2">
          <v-card-title class="pa-4">
            <v-icon icon="mdi-chart-pie" class="mr-2" color="primary" />
            Распределение по статусам
          </v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item v-for="item in statusDistribution" :key="item.name">
                <template v-slot:prepend>
                  <v-avatar :color="item.color" size="32">
                    <v-icon :icon="item.icon" color="white" size="18" />
                  </v-avatar>
                </template>
                <v-list-item-title>{{ item.name }}</v-list-item-title>
                <template v-slot:append>
                  <div class="d-flex align-center">
                    <span class="font-weight-bold mr-3">{{ item.count }}</span>
                    <v-progress-circular
                      :model-value="item.percentage"
                      :color="item.color"
                      size="40"
                      width="4"
                    >
                      {{ item.percentage }}%
                    </v-progress-circular>
                  </div>
                </template>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card elevation="2">
          <v-card-title class="pa-4">
            <v-icon icon="mdi-flag" class="mr-2" color="primary" />
            Распределение по приоритетам
          </v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item v-for="item in priorityDistribution" :key="item.name">
                <template v-slot:prepend>
                  <v-avatar :color="item.color" size="32">
                    <v-icon :icon="item.icon" color="white" size="18" />
                  </v-avatar>
                </template>
                <v-list-item-title>{{ item.name }}</v-list-item-title>
                <template v-slot:append>
                  <div class="d-flex align-center">
                    <span class="font-weight-bold mr-3">{{ item.count }}</span>
                    <v-progress-circular
                      :model-value="item.percentage"
                      :color="item.color"
                      size="40"
                      width="4"
                    >
                      {{ item.percentage }}%
                    </v-progress-circular>
                  </div>
                </template>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const tasks = ref([])

const totalTasks = computed(() => tasks.value.length)
const completedTasks = computed(() => tasks.value.filter(t => t.status === 'done').length)

const completionPercentage = computed(() => {
  return totalTasks.value ? Math.round((completedTasks.value / totalTasks.value) * 100) : 0
})

const stats = computed(() => {
  const total = totalTasks.value
  const todo = tasks.value.filter(t => t.status === 'todo').length
  const progress = tasks.value.filter(t => t.status === 'in-progress').length
  const done = completedTasks.value
  
  return [
    { title: 'Всего задач', value: total, percentage: total ? 100 : 0, color: 'primary', colorHex: '#7C4DFF' },
    { title: 'В работе', value: progress, percentage: total ? Math.round((progress / total) * 100) : 0, color: 'warning', colorHex: '#FF6B6B' },
    { title: 'Выполнено', value: done, percentage: total ? Math.round((done / total) * 100) : 0, color: 'success', colorHex: '#4CAF50' },
    { title: 'Осталось', value: todo + progress, percentage: total ? Math.round(((todo + progress) / total) * 100) : 0, color: 'info', colorHex: '#2196F3' }
  ]
})

const statusDistribution = computed(() => {
  const total = totalTasks.value
  const todo = tasks.value.filter(t => t.status === 'todo').length
  const progress = tasks.value.filter(t => t.status === 'in-progress').length
  const done = completedTasks.value
  
  return [
    { name: 'To Do', count: todo, percentage: total ? Math.round((todo / total) * 100) : 0, color: '#7C4DFF', icon: 'mdi-format-list-checkbox' },
    { name: 'In Progress', count: progress, percentage: total ? Math.round((progress / total) * 100) : 0, color: '#FF6B6B', icon: 'mdi-progress-clock' },
    { name: 'Done', count: done, percentage: total ? Math.round((done / total) * 100) : 0, color: '#4CAF50', icon: 'mdi-check-circle' }
  ]
})

const priorityDistribution = computed(() => {
  const total = totalTasks.value
  const high = tasks.value.filter(t => t.priority === 'high').length
  const medium = tasks.value.filter(t => t.priority === 'medium').length
  const low = tasks.value.filter(t => t.priority === 'low').length
  
  return [
    { name: 'Высокий', count: high, percentage: total ? Math.round((high / total) * 100) : 0, color: '#F44336', icon: 'mdi-alert' },
    { name: 'Средний', count: medium, percentage: total ? Math.round((medium / total) * 100) : 0, color: '#FFC107', icon: 'mdi-alert-circle' },
    { name: 'Низкий', count: low, percentage: total ? Math.round((low / total) * 100) : 0, color: '#4CAF50', icon: 'mdi-information' }
  ]
})

const loadFromLocalStorage = () => {
  const saved = localStorage.getItem('tasks')
  if (saved) {
    tasks.value = JSON.parse(saved)
  }
}

onMounted(() => {
  loadFromLocalStorage()
})
</script>

<style scoped>
.stat-card {
  background: rgba(22, 33, 62, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(124, 77, 255, 0.2);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
  line-height: 1;
}

.stat-title {
  font-size: 0.8rem;
  opacity: 0.8;
  margin-top: 4px;
}

.stat-percentage {
  font-size: 0.7rem;
  font-weight: 500;
}
</style>