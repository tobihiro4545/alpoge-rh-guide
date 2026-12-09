import DefaultTheme from 'vitepress/theme'
import ProofRoadmap from './components/ProofRoadmap.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ProofRoadmap', ProofRoadmap)
  },
}
