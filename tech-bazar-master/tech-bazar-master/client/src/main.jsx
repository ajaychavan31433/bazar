import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from "./App.jsx"
// import reduxStore from './client-redux/clientStore.js'
import "bootstrap/dist/css/bootstrap.min.css"
import { Provider } from 'react-redux'
import reduxStore from './client-redux/clientStore.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={reduxStore}>
      <App />
    </Provider>
  </StrictMode>,
)
