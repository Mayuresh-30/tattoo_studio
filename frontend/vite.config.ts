import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const demoRobots: Plugin = {
  name: 'tattoo-demo-robots',
  apply: 'build',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nDisallow: /\n' })
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), demoRobots],
  resolve: { dedupe: ['react', 'react-dom'] },
})
