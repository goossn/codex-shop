import { createApp } from 'vue'
import App from './App.vue'
import './assets/style.css'
import { revealDirective } from './directives/reveal'
import { countDirective } from './directives/count'

const app = createApp(App)

app.directive('reveal', revealDirective)
app.directive('count', countDirective)

app.mount('#app')
