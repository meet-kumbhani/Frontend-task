import React from 'react'
import { useLocation } from 'react-router-dom';
import AppRouter from './router/Route'
import Header from './components/layout/Header'
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './assets/css/Style.css'
import 'bootstrap-icons/font/bootstrap-icons.css';
import Footer from './components/layout/Footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const location = useLocation();
  const isChatRoute = location.pathname === '/chat';

  return (
    <div className=''>
      {!isChatRoute && <Header />}
      <AppRouter />
      {!isChatRoute && <Footer />}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  )
}

export default App