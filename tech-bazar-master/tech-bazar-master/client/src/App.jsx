import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/public/Home'
import PublicLayout from './components/layouts/PublicLayout'
import Login from './pages/public/Login'
import Cart from './pages/public/Cart'
import NotFound from './pages/share/NotFound'
import AdminLayout from './components/layouts/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import Details from './components/public/details/Details'
import AdminLogin from './pages/public/AdminLogin'
import AdminProducts from './pages/admin/AdminProducts'
import "react-toastify/ReactToastify.css"
import { ToastContainer } from "react-toastify"
import ScrollToTop from './pages/share/ScrollToTop'
const App = () => {
  return <div className='min-h-screen bg-white'>
    <ToastContainer />
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path='/' element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path='login' element={<Login />} />
          <Route path='admin-login' element={<AdminLogin />} />
          <Route path='cart' element={<Cart />} />
          <Route path='details/:id' element={<Details />} />
        </Route>
        <Route path='/admin' element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<AdminProducts />} />
        </Route>
        <Route path='*' element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </div>
}
export default App; 