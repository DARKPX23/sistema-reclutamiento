import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // Importa el enrutador que creaste
import './style.css' // <-- AGREGA ESTA LÍNEA para cargar tus estilos de Tailwind
const app = createApp(App)

app.use(router) // Le dice a Vue que use las rutas

app.mount('#app')