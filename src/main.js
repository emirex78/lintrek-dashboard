import './assets/main.css'
import '@fortawesome/fontawesome-free/css/all.min.css'

// Font Awesome setup
import { library } from '@fortawesome/fontawesome-svg-core'
//import { BootstrapIconsPlugin } from "bootstrap-icons-vue";
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faChartBar, faLink, faCreditCard, faCog, faArrowRightFromBracket, faAnglesLeft,faAnglesRight, faBars, faCircleCheck, faTimes} from '@fortawesome/free-solid-svg-icons'

library.add(faChartBar, faLink, faCreditCard, faCog, faArrowRightFromBracket, faAnglesLeft,faAnglesRight, faBars, faCircleCheck ,faTimes)


import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.component('font-awesome-icon', FontAwesomeIcon)
//app.use(BootstrapIconsPlugin);
app.use(createPinia())
app.use(router)


app.mount('#app')


