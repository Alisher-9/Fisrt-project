import 'figma:foundry-client-api'
import './src/styles/index.css'
import { createRoot } from 'react-dom/client'
import App from './src/app/App.tsx'

export const Code1_4 = () => import('./src/app/App.tsx');

const container = document.getElementById('root')
if (container) {
  const root = createRoot(container)
  root.render(<App />)
}