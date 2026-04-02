<template>
  <v-app>
    <!-- Шапка с навигацией -->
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
          <!-- ТРИ КНОПКИ НАВИГАЦИИ -->
          <v-btn
            :to="{ name: 'Board' }"
            variant="text"
            :color="$route.name === 'Board' ? 'primary' : 'grey'"
            prepend-icon="mdi-view-dashboard"
          >
            Доска
          </v-btn>
          
          <v-btn
            :to="{ name: 'Stats' }"
            variant="text"
            :color="$route.name === 'Stats' ? 'primary' : 'grey'"
            prepend-icon="mdi-chart-box"
          >
            Статистика
          </v-btn>
          
          <v-btn
            :to="{ name: 'About' }"
            variant="text"
            :color="$route.name === 'About' ? 'primary' : 'grey'"
            prepend-icon="mdi-information"
          >
            О проекте
          </v-btn>

          <v-btn
            variant="flat"
            prepend-icon="mdi-plus"
            color="primary"
            @click="openAddDialogFromNav"
          >
            Новая задача
          </v-btn>

          <v-btn
            variant="text"
            icon="mdi-delete-sweep"
            color="error"
            @click="clearAllTasksFromNav"
          />
        </div>
      </v-container>
    </v-app-bar>

    <v-main class="bg-background">
      <router-view ref="boardViewRef" />
    </v-main>
    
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
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const boardViewRef = ref(null)
const snackbar = ref({ show: false, text: '', color: 'success' })

// Открыть диалог добавления задачи
const openAddDialogFromNav = () => {
  if (route.name !== 'Board') {
    router.push({ name: 'Board' })
    setTimeout(() => {
      if (boardViewRef.value && boardViewRef.value.openAddDialog) {
        boardViewRef.value.openAddDialog()
      }
    }, 100)
  } else {
    if (boardViewRef.value && boardViewRef.value.openAddDialog) {
      boardViewRef.value.openAddDialog()
    }
  }
}

// Очистить все задачи
const clearAllTasksFromNav = () => {
  if (confirm('Вы уверены, что хотите удалить все задачи?')) {
    localStorage.removeItem('tasks')
    showSnackbar('Все задачи удалены', 'warning')
    window.location.reload()
  }
}

const showSnackbar = (text, color = 'success') => {
  snackbar.value = { show: true, text, color }
  setTimeout(() => {
    snackbar.value.show = false
  }, 3000)
}
</script>

<style>
.bg-background {
  background: #1A1A2E;
  min-height: 100vh;
}

.gap-3 {
  gap: 12px;
}
</style>