<template>
  <v-container class="pa-6">
    <div class="d-flex align-center mb-6">
      <v-icon icon="mdi-information" size="36" color="primary" class="mr-3" />
      <div>
        <h1 class="text-h4 font-weight-bold">О проекте</h1>
        <p class="text-subtitle-1 text-grey">Информация о приложении</p>
      </div>
    </div>

    <v-row>
      <v-col cols="12" md="6">
        <v-card elevation="2" class="about-card">
          <v-card-text class="pa-6">
            <div class="text-center mb-4">
              <v-icon icon="mdi-view-dashboard" size="64" color="primary" class="mb-3" />
              <h2 class="text-h5 font-weight-bold gradient-text">TaskFlow</h2>
              <p class="text-subtitle-1 text-grey mt-2">Версия 2.0.0</p>
            </div>

            <v-divider class="my-4" />

            <div class="d-flex align-center mb-3">
              <v-icon icon="mdi-check-circle" color="success" class="mr-3" />
              <span>Управление задачами с drag-and-drop</span>
            </div>
            <div class="d-flex align-center mb-3">
              <v-icon icon="mdi-magnify" color="primary" class="mr-3" />
              <span>Поиск и фильтрация задач</span>
            </div>
            <div class="d-flex align-center mb-3">
              <v-icon icon="mdi-chart-box" color="info" class="mr-3" />
              <span>Детальная статистика и аналитика</span>
            </div>
            <div class="d-flex align-center mb-3">
              <v-icon icon="mdi-tag" color="warning" class="mr-3" />
              <span>Категории и приоритеты задач</span>
            </div>
            <div class="d-flex align-center mb-3">
              <v-icon icon="mdi-calendar" color="error" class="mr-3" />
              <span>Сроки выполнения с подсветкой</span>
            </div>
            <div class="d-flex align-center mb-3">
              <v-icon icon="mdi-database" color="green" class="mr-3" />
              <span>Локальное сохранение данных</span>
            </div>
            <div class="d-flex align-center mb-3">
              <v-icon icon="mdi-routes" color="purple" class="mr-3" />
              <span>Маршрутизация с Vue Router</span>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card elevation="2" class="about-card">
          <v-card-text class="pa-6">
            <h3 class="text-h6 font-weight-bold mb-4">
              <v-icon icon="mdi-code-tags" class="mr-2" color="primary" />
              Технологии
            </h3>

            <div class="d-flex flex-wrap gap-2 mb-4">
              <v-chip color="primary" variant="flat">Vue 3</v-chip>
              <v-chip color="primary" variant="flat">Vuetify 3</v-chip>
              <v-chip color="primary" variant="flat">Vue Router 4</v-chip>
              <v-chip color="primary" variant="flat">Vite</v-chip>
              <v-chip color="primary" variant="flat">JavaScript ES6+</v-chip>
              <v-chip color="primary" variant="flat">HTML5 Drag-and-Drop</v-chip>
              <v-chip color="primary" variant="flat">LocalStorage API</v-chip>
            </div>

            <v-divider class="my-4" />

            <h3 class="text-h6 font-weight-bold mb-4">
              <v-icon icon="mdi-account" class="mr-2" color="primary" />
              Автор
            </h3>

            <div class="d-flex align-center mb-4">
              <v-avatar color="primary" size="56" class="mr-3">
                <v-icon icon="mdi-github" color="white" size="32" />
              </v-avatar>
              <div>
                <div class="text-subtitle-1 font-weight-medium">Kaitoshi-bit</div>
                <a href="https://github.com/Kaitoshi-bit" target="_blank" class="text-decoration-none">
                  <v-icon icon="mdi-github" size="16" class="mr-1" />
                  github.com/Kaitoshi-bit
                </a>
              </div>
            </div>

            <v-divider class="my-4" />

            <h3 class="text-h6 font-weight-bold mb-4">
              <v-icon icon="mdi-information-outline" class="mr-2" color="primary" />
              Лицензия
            </h3>

            <p class="text-body-2 text-grey">
              Проект распространяется под лицензией MIT. 
              Вы можете свободно использовать, модифицировать и распространять этот код.
            </p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.about-card {
  background: rgba(22, 33, 62, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(124, 77, 255, 0.2);
  height: 100%;
}

.gradient-text {
  background: linear-gradient(135deg, #7C4DFF 0%, #FF6B6B 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

a {
  color: #7C4DFF;
  transition: color 0.3s ease;
  text-decoration: none;
}

a:hover {
  color: #FF6B6B;
}

.gap-2 {
  gap: 8px;
}
</style>