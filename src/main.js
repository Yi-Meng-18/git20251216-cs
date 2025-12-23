import { createApp } from 'vue'
// import './style.css'
import App from './App.vue'
import ClassStr from './components/ClassStr.vue'
import ClassArray from './components/ClassArray.vue'
import ClassObject from './components/ClassObject.vue'
import OptionsAPI from './components/OptionsAPI.vue'
import CompositionAPI from './components/CompositionAPI.vue'

createApp(App).mount('#app')
createApp(ClassStr).mount('#classStr')
createApp(ClassArray).mount('#classArray')
createApp(ClassObject).mount('#classObject')
createApp(OptionsAPI).mount('#optionsAPI')
createApp(CompositionAPI).mount('#compositionAPI')