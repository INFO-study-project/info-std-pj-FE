import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/authPage/SigninPage'
import SignUpPage from './pages/authPage/SignupPage'
import MainPage from './pages/MainPage/HomePage'
import './index.css'

function App() {
  const [isLogined, setIsLogined] = useState(
    () => localStorage.getItem('studyfit:isLogined') === 'true'
  )

  return (
    <Routes>
      <Route
        path="/login"
        element={<LoginPage issuccess={() => {
          localStorage.setItem('studyfit:isLogined', 'true')
          setIsLogined(true)
        }} />}
      />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/" element={<MainPage isLogined={isLogined} />} />
    </Routes>
  )
}

const root = document.getElementById('root')

if (!root) {
  throw new Error('Root element not found')
}

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)