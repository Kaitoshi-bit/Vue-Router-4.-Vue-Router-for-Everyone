<template>
  <v-app>
    <!-- Шапка -->
    <v-app-bar app elevation="0" color="surface">
      <v-container class="d-flex align-center justify-space-between">
        <div class="d-flex align-center">
          <v-icon 
            icon="mdi-view-dashboard" 
            size="36" 
            color="primary"
            class="mr-3"
          />
          <div>
            <v-app-bar-title class="text-h4 font-weight-bold">
              TaskFlow
            </v-app-bar-title>
            <div class="text-caption text-grey-lighten-1">
              Управляй задачами с удовольствием
            </div>
          </div>
        </div>
        
        <div class="d-flex gap-3">
          <v-btn
            variant="text"
            prepend-icon="mdi-magnify"
            :color="showSearch ? 'primary' : 'grey'"
            @click="showSearch = !showSearch; if(showSearch) showStats = false"
          >
            Поиск
          </v-btn>
          <v-btn
            variant="text"
            prepend-icon="mdi-chart-box"
            :color="showStats ? 'primary' : 'grey'"
            @click="showStats = !showStats; if(showStats) showSearch = false"
          >
            Статистика
          </v-btn>
          <v-btn
            variant="flat"
            prepend-icon="mdi-plus"
            color="primary"
            @click="openAddDialog"
          >
            Новая задача
          </v-btn>
          <v-btn
            variant="text"
            icon="mdi-delete-sweep"
            color="error"
            @click="clearAllTasks"
          />
        </div>
      </v-container>
    </v-app-bar>

    <!-- Панель поиска - УЛУЧШЕННАЯ -->
    <v-slide-y-transition>
      <div v-if="showSearch" class="search-panel">
        <v-card class="search-card" elevation="4">
          <v-card-text class="pa-6">
            <div class="d-flex align-center mb-4">
              <v-icon icon="mdi-magnify" size="28" color="primary" class="mr-3" />
              <span class="text-h6 font-weight-medium">Поиск и фильтрация</span>
              <v-spacer />
              <v-btn icon="mdi-close" variant="text" size="small" @click="showSearch = false" />
            </div>
            
            <v-row>
              <v-col cols="12" md="8">
                <v-text-field
                  v-model="searchQuery"
                  label="Поиск по названию или описанию"
                  prepend-inner-icon="mdi-magnify"
                  variant="outlined"
                  density="comfortable"
                  clearable
                  hide-details
                >
                  <template v-if="searchQuery" v-slot:append>
                    <v-fade-transition leave-absolute>
                      <v-chip size="small" color="primary" class="mr-2">
                        {{ filteredTasksCount }} найдено
                      </v-chip>
                    </v-fade-transition>
                  </template>
                </v-text-field>
              </v-col>
              <v-col cols="12" md="4">
                <v-select
                  v-model="filterPriority"
                  label="Фильтр по приоритету"
                  :items="priorityFilterOptions"
                  variant="outlined"
                  density="comfortable"
                  clearable
                  hide-details
                >
                  <template v-slot:prepend-item>
                    <v-list-item @click="filterPriority = null">
                      <v-list-item-title>Все приоритеты</v-list-item-title>
                    </v-list-item>
                  </template>
                </v-select>
              </v-col>
            </v-row>
            
            <!-- Активные фильтры -->
            <div v-if="searchQuery || filterPriority" class="mt-4 d-flex gap-2">
              <span class="text-caption text-grey">Активные фильтры:</span>
              <v-chip v-if="searchQuery" size="small" closable @click:close="searchQuery = ''">
                Поиск: {{ searchQuery }}
              </v-chip>
              <v-chip v-if="filterPriority" size="small" :color="getPriorityColor(filterPriority)" closable @click:close="filterPriority = null">
                {{ getPriorityText(filterPriority) }} приоритет
              </v-chip>
            </div>
          </v-card-text>
        </v-card>
      </div>
    </v-slide-y-transition>

    <!-- Статистика - КРУПНАЯ И КРАСИВАЯ -->
    <v-slide-y-transition>
      <div v-if="showStats" class="stats-panel">
        <v-card class="stats-card" elevation="4">
          <v-card-text class="pa-6">
            <div class="d-flex align-center mb-6">
              <v-icon icon="mdi-chart-box" size="28" color="primary" class="mr-3" />
              <span class="text-h6 font-weight-medium">Аналитика задач</span>
              <v-spacer />
              <v-btn icon="mdi-close" variant="text" size="small" @click="showStats = false" />
            </div>
            
            <v-row>
              <v-col cols="12" md="3" v-for="stat in stats" :key="stat.title">
                <v-card class="stat-item" :color="stat.color" variant="tonal" elevation="0">
                  <v-card-text class="text-center pa-4">
                    <div class="stat-value">{{ stat.value }}</div>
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

            <!-- Дополнительная статистика -->
            <v-divider class="my-4" />
            
            <v-row>
              <v-col cols="12" md="4">
                <div class="text-center">
                  <div class="text-h3 font-weight-bold text-primary">{{ completionPercentage }}%</div>
                  <div class="text-subtitle-2 text-grey">Общий прогресс</div>
                </div>
              </v-col>
              <v-col cols="12" md="8">
                <v-progress-linear
                  :model-value="completionPercentage"
                  color="primary"
                  height="20"
                  rounded
                >
                  <template v-slot:default="{ value }">
                    <strong class="text-white">{{ Math.round(value) }}% выполнено</strong>
                  </template>
                </v-progress-linear>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </div>
    </v-slide-y-transition>

    <v-main class="bg-background">
      <v-container fluid class="pa-6">
        <!-- Доска задач -->
        <v-row class="board">
          <v-col
            v-for="column in columns"
            :key="column.status"
            cols="12"
            md="4"
          >
            <v-card class="column-card" elevation="2">
              <v-card-title class="pa-4">
                <div class="d-flex align-center justify-space-between">
                  <div class="d-flex align-center">
                    <v-avatar :color="column.color" size="40" class="mr-3">
                      <v-icon :icon="column.icon" color="white" size="24" />
                    </v-avatar>
                    <div>
                      <span class="text-h6 font-weight-medium">{{ column.title }}</span>
                      <div class="text-caption text-grey-lighten-1">
                        {{ getTasksByStatus(column.status).length }} задач
                      </div>
                    </div>
                  </div>
                  <v-chip :color="column.color" variant="flat" size="small">
                    {{ getTasksByStatus(column.status).length }}
                  </v-chip>
                </div>
              </v-card-title>

              <v-divider />
              
              <v-card-text class="pa-2">
                <div
                  class="tasks-container"
                  :class="{ 'drag-over': dragOver === column.status }"
                  @drop="onDrop($event, column.status)"
                  @dragover.prevent="onDragOver(column.status)"
                  @dragleave="onDragLeave"
                >
                  <transition-group name="task-list" tag="div">
                    <div
                      v-for="task in getFilteredTasksByStatus(column.status)"
                      :key="task.id"
                      draggable="true"
                      @dragstart="onDragStart($event, task)"
                      @dragend="onDragEnd"
                      class="task-card-wrapper"
                    >
                      <v-card
                        class="task-card mb-3"
                        elevation="2"
                        @click="openEditDialog(task)"
                      >
                        <v-card-item>
                          <div class="d-flex justify-space-between align-start">
                            <div class="flex-grow-1">
                              <v-card-title class="text-subtitle-1 pa-0 font-weight-medium">
                                {{ task.title }}
                                <v-chip
                                  v-if="task.category"
                                  size="x-small"
                                  variant="tonal"
                                  class="ml-2"
                                  :color="getCategoryColor(task.category)"
                                >
                                  {{ task.category }}
                                </v-chip>
                              </v-card-title>
                              <v-card-subtitle class="mt-2">
                                <v-chip
                                  :color="getPriorityColor(task.priority)"
                                  size="x-small"
                                  variant="tonal"
                                  class="mr-2"
                                >
                                  {{ getPriorityText(task.priority) }}
                                </v-chip>
                                <v-chip
                                  v-if="task.deadline"
                                  size="x-small"
                                  variant="tonal"
                                  :color="getDeadlineColor(task.deadline)"
                                >
                                  📅 {{ formatDate(task.deadline) }}
                                </v-chip>
                                <span class="text-caption text-grey ml-2">
                                  🕐 {{ formatDate(task.createdAt) }}
                                </span>
                              </v-card-subtitle>
                            </div>
                            <v-menu>
                              <template v-slot:activator="{ props }">
                                <v-btn
                                  icon="mdi-dots-vertical"
                                  variant="text"
                                  size="small"
                                  v-bind="props"
                                  @click.stop
                                />
                              </template>
                              <v-list density="compact">
                                <v-list-item @click="editTask(task)">
                                  <v-list-item-title>
                                    <v-icon icon="mdi-pencil" size="small" class="mr-2" />
                                    Редактировать
                                  </v-list-item-title>
                                </v-list-item>
                                <v-list-item @click="deleteTask(task.id)">
                                  <v-list-item-title class="text-error">
                                    <v-icon icon="mdi-delete" size="small" class="mr-2" />
                                    Удалить
                                  </v-list-item-title>
                                </v-list-item>
                              </v-list>
                            </v-menu>
                          </div>
                          
                          <v-card-text v-if="task.description" class="pa-0 mt-2 text-body-2 text-grey">
                            {{ task.description }}
                          </v-card-text>
                        </v-card-item>
                      </v-card>
                    </div>
                  </transition-group>
                </div>
                
                <v-btn
                  v-if="getFilteredTasksByStatus(column.status).length === 0"
                  variant="text"
                  block
                  class="mt-2"
                  prepend-icon="mdi-plus"
                  @click="openAddDialogWithStatus(column.status)"
                >
                  Добавить задачу
                </v-btn>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <!-- Диалог добавления/редактирования -->
    <v-dialog v-model="dialog" max-width="600">
      <v-card>
        <v-card-title class="pa-4 bg-primary">
          <span class="text-white">{{ editingTask ? 'Редактировать задачу' : 'Новая задача' }}</span>
        </v-card-title>
        
        <v-card-text class="pa-4">
          <v-text-field
            v-model="formData.title"
            label="Название задачи *"
            variant="outlined"
            :rules="[v => !!v || 'Обязательное поле']"
            hide-details="auto"
            class="mb-4"
          />
          
          <v-textarea
            v-model="formData.description"
            label="Описание"
            variant="outlined"
            rows="3"
            class="mb-4"
          />
          
          <v-select
            v-model="formData.category"
            label="Категория"
            :items="categoryOptions"
            variant="outlined"
            class="mb-4"
          />
          
          <v-select
            v-model="formData.priority"
            label="Приоритет"
            :items="priorityOptions"
            variant="outlined"
            class="mb-4"
          />
          
          <v-text-field
            v-model="formData.deadline"
            label="Срок выполнения"
            variant="outlined"
            type="date"
            class="mb-4"
          />
          
          <v-select
            v-model="formData.status"
            label="Статус"
            :items="statusOptions"
            variant="outlined"
          />
        </v-card-text>
        
        <v-divider />
        
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn variant="text" @click="closeDialog">
            Отмена
          </v-btn>
          <v-btn
            color="primary"
            variant="flat"
            @click="saveTask"
            :disabled="!formData.title"
          >
            {{ editingTask ? 'Сохранить' : 'Создать' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    
    <!-- Уведомления -->
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      timeout="3000"
      location="top"
    >
      {{ snackbar.text }}
      <template v-slot:actions>
        <v-btn variant="text" icon="mdi-close" @click="snackbar.show = false" />
      </template>
    </v-snackbar>
  </v-app>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// Колонки доски
const columns = ref([
  { status: 'todo', title: '📝 To Do', icon: 'mdi-format-list-checkbox', color: '#7C4DFF' },
  { status: 'in-progress', title: '⚡ In Progress', icon: 'mdi-progress-clock', color: '#FF6B6B' },
  { status: 'done', title: '✅ Done', icon: 'mdi-check-circle', color: '#4CAF50' }
])

// Задачи
const tasks = ref([])

// UI состояния
const dialog = ref(false)
const editingTask = ref(null)
const snackbar = ref({ show: false, text: '', color: 'success' })
const showSearch = ref(false)
const showStats = ref(false)
const searchQuery = ref('')
const filterPriority = ref(null)
const dragOver = ref(null)

// Форма
const formData = ref({
  title: '',
  description: '',
  category: '',
  priority: 'medium',
  deadline: null,
  status: 'todo'
})

// Опции
const priorityOptions = ref([
  { title: '🔥 Высокий', value: 'high' },
  { title: '⚠️ Средний', value: 'medium' },
  { title: '💚 Низкий', value: 'low' }
])

const priorityFilterOptions = ref([
  { title: '🔥 Высокий', value: 'high' },
  { title: '⚠️ Средний', value: 'medium' },
  { title: '💚 Низкий', value: 'low' }
])

const categoryOptions = ref(['Работа', 'Личное', 'Учеба', 'Здоровье', 'Финансы', 'Другое'])

const statusOptions = computed(() => columns.value.map(c => ({
  title: c.title,
  value: c.status
})))

let draggedTask = null

// Подсчет отфильтрованных задач
const filteredTasksCount = computed(() => {
  let filtered = tasks.value
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(task => 
      task.title.toLowerCase().includes(query) ||
      (task.description && task.description.toLowerCase().includes(query))
    )
  }
  if (filterPriority.value) {
    filtered = filtered.filter(task => task.priority === filterPriority.value)
  }
  return filtered.length
})

// Статистика
const stats = computed(() => {
  const total = tasks.value.length
  const todo = tasks.value.filter(t => t.status === 'todo').length
  const progress = tasks.value.filter(t => t.status === 'in-progress').length
  const done = tasks.value.filter(t => t.status === 'done').length
  
  return [
    { title: 'Всего задач', value: total, percentage: total ? 100 : 0, color: 'primary' },
    { title: 'В работе', value: progress, percentage: total ? Math.round((progress / total) * 100) : 0, color: 'warning' },
    { title: 'Выполнено', value: done, percentage: total ? Math.round((done / total) * 100) : 0, color: 'success' },
    { title: 'Осталось', value: todo + progress, percentage: total ? Math.round(((todo + progress) / total) * 100) : 0, color: 'info' }
  ]
})

const completionPercentage = computed(() => {
  const total = tasks.value.length
  const done = tasks.value.filter(t => t.status === 'done').length
  return total ? Math.round((done / total) * 100) : 0
})

const getTasksByStatus = (status) => {
  return tasks.value.filter(task => task.status === status)
}

const getFilteredTasksByStatus = (status) => {
  let filtered = getTasksByStatus(status)
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(task => 
      task.title.toLowerCase().includes(query) ||
      (task.description && task.description.toLowerCase().includes(query))
    )
  }
  
  if (filterPriority.value) {
    filtered = filtered.filter(task => task.priority === filterPriority.value)
  }
  
  return filtered
}

const getPriorityColor = (priority) => {
  const colors = { high: 'error', medium: 'warning', low: 'success' }
  return colors[priority]
}

const getPriorityText = (priority) => {
  const texts = { high: 'Высокий', medium: 'Средний', low: 'Низкий' }
  return texts[priority]
}

const getCategoryColor = (category) => {
  const colors = {
    'Работа': 'blue',
    'Личное': 'purple',
    'Учеба': 'green',
    'Здоровье': 'pink',
    'Финансы': 'orange',
    'Другое': 'grey'
  }
  return colors[category] || 'grey'
}

const getDeadlineColor = (deadline) => {
  if (!deadline) return 'grey'
  const now = new Date()
  const deadlineDate = new Date(deadline)
  const daysLeft = Math.ceil((deadlineDate - now) / (1000 * 60 * 60 * 24))
  if (daysLeft < 0) return 'error'
  if (daysLeft < 3) return 'warning'
  return 'success'
}

const formatDate = (date) => {
  if (!date) return ''
  const d = new Date(date)
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })
}

// Drag and drop
const onDragStart = (event, task) => {
  draggedTask = task
  event.dataTransfer.effectAllowed = 'move'
}

const onDragEnd = () => {
  draggedTask = null
  dragOver.value = null
}

const onDragOver = (status) => {
  dragOver.value = status
}

const onDragLeave = () => {
  dragOver.value = null
}

const onDrop = (event, newStatus) => {
  event.preventDefault()
  dragOver.value = null
  
  if (draggedTask && draggedTask.status !== newStatus) {
    const taskIndex = tasks.value.findIndex(t => t.id === draggedTask.id)
    if (taskIndex !== -1) {
      tasks.value[taskIndex].status = newStatus
      saveToLocalStorage()
      showSnackbar(`Задача перемещена`, 'info')
    }
  }
  draggedTask = null
}

// Диалоги
const openAddDialog = () => {
  editingTask.value = null
  formData.value = {
    title: '',
    description: '',
    category: '',
    priority: 'medium',
    deadline: null,
    status: 'todo'
  }
  dialog.value = true
}

const openAddDialogWithStatus = (status) => {
  openAddDialog()
  formData.value.status = status
}

const openEditDialog = (task) => {
  editingTask.value = task
  formData.value = { ...task }
  dialog.value = true
}

const saveTask = () => {
  if (!formData.value.title) return
  
  if (editingTask.value) {
    const index = tasks.value.findIndex(t => t.id === editingTask.value.id)
    if (index !== -1) {
      tasks.value[index] = { ...formData.value, id: editingTask.value.id, createdAt: editingTask.value.createdAt }
      showSnackbar('Задача обновлена', 'success')
    }
  } else {
    const newTask = {
      ...formData.value,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }
    tasks.value.push(newTask)
    showSnackbar('Задача создана', 'success')
  }
  
  closeDialog()
  saveToLocalStorage()
}

const deleteTask = (id) => {
  tasks.value = tasks.value.filter(t => t.id !== id)
  saveToLocalStorage()
  showSnackbar('Задача удалена', 'error')
}

const clearAllTasks = () => {
  if (confirm('Вы уверены, что хотите удалить все задачи?')) {
    tasks.value = []
    saveToLocalStorage()
    showSnackbar('Все задачи удалены', 'warning')
  }
}

const editTask = (task) => {
  openEditDialog(task)
}

const closeDialog = () => {
  dialog.value = false
  editingTask.value = null
  formData.value = {
    title: '',
    description: '',
    category: '',
    priority: 'medium',
    deadline: null,
    status: 'todo'
  }
}

const showSnackbar = (text, color = 'success') => {
  snackbar.value = { show: true, text, color }
}

const saveToLocalStorage = () => {
  localStorage.setItem('tasks', JSON.stringify(tasks.value))
}

const loadFromLocalStorage = () => {
  const saved = localStorage.getItem('tasks')
  if (saved) {
    tasks.value = JSON.parse(saved)
  } else {
    tasks.value = [
      {
        id: 1,
        title: 'Изучить Vuetify 3',
        description: 'Изучить основные компоненты и возможности фреймворка',
        category: 'Учеба',
        priority: 'high',
        deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'todo',
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        title: 'Создать доску задач',
        description: 'Реализовать drag-and-drop и управление задачами',
        category: 'Работа',
        priority: 'medium',
        deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'in-progress',
        createdAt: new Date().toISOString()
      },
      {
        id: 3,
        title: 'Написать документацию',
        description: 'Оформить README и комментарии к коду',
        category: 'Работа',
        priority: 'low',
        deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'done',
        createdAt: new Date().toISOString()
      }
    ]
  }
}

onMounted(() => {
  loadFromLocalStorage()
})
</script>

<style scoped>
.board {
  max-width: 1400px;
  margin: 0 auto;
}

.column-card {
  height: calc(100vh - 200px);
  display: flex;
  flex-direction: column;
  background: rgba(22, 33, 62, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(124, 77, 255, 0.1);
}

.tasks-container {
  min-height: 400px;
  max-height: calc(100vh - 280px);
  overflow-y: auto;
  padding: 8px;
}

.tasks-container.drag-over {
  background: rgba(124, 77, 255, 0.1);
  border: 2px dashed #7C4DFF;
  border-radius: 8px;
}

.task-card-wrapper {
  cursor: move;
}

.task-card {
  cursor: pointer;
  transition: all 0.3s ease;
  background: rgba(26, 26, 46, 0.8);
  border-left: 3px solid #7C4DFF;
}

.task-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

/* Поиск и статистика */
.search-panel, .stats-panel {
  position: relative;
  z-index: 10;
  margin: 0 24px;
}

.search-card, .stats-card {
  background: rgba(22, 33, 62, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(124, 77, 255, 0.2);
}

.stat-item {
  transition: all 0.3s ease;
  border: 1px solid rgba(124, 77, 255, 0.2);
}

.stat-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
  line-height: 1;
}

.stat-title {
  font-size: 0.875rem;
  opacity: 0.8;
  margin-top: 4px;
}

.stat-percentage {
  font-size: 0.75rem;
  font-weight: 500;
}

/* Анимации списка */
.task-list-enter-active,
.task-list-leave-active {
  transition: all 0.3s ease;
}

.task-list-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.task-list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

/* Скроллбар */
.tasks-container::-webkit-scrollbar {
  width: 6px;
}

.tasks-container::-webkit-scrollbar-track {
  background: rgba(124, 77, 255, 0.1);
  border-radius: 3px;
}

.tasks-container::-webkit-scrollbar-thumb {
  background: #7C4DFF;
  border-radius: 3px;
}

.gap-3 {
  gap: 12px;
}

.gap-2 {
  gap: 8px;
}
</style>