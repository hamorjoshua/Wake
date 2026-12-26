import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'The Last Ferry',
      shortName: 'Wake',
      description: 'Run a ferry that cannot carry everyone.',
      bar: '#0a535b',
      paper: '#ecf3ee',
    }),
  ],
})
