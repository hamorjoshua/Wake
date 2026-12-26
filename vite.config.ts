import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'Lee Shore',
      shortName: 'Wake',
      description: 'No ship belongs to anyone. The last crew to touch it collects the money.',
      bar: '#006875',
      paper: '#faf9f5',
    }),
  ],
})
