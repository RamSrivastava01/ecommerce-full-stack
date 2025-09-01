
import './App.css'
import Signup from './features/auth/components/Signup'
import Cart from './features/cart/Cart'
import CartPage from './pages/CartPage'
import Checkout from './pages/Checkout'
import Home from './pages/Home'
import LoginPage from './pages/LoginPage'
import ProductDetailsPage from './pages/ProductDetailsPage'

import SignupPage from './pages/SignupPage'
import { createBrowserRouter, RouterProvider, Route, Link } from 'react-router-dom'

const router = createBrowserRouter([
   {
      path: '/',
      element: <Home />
   }, {
      path: "/login",
      element: <LoginPage />
   }
   , {
      path: "/signup",
      element: <SignupPage />
   }, {
      path: "/cart",
      element: <CartPage />

   }, {
      path: "/checkout",
      element: <Checkout />
   }, {
            path: "/product-details",
            element: <ProductDetailsPage />
         }
])

function App() {

   return (
      <>
         <RouterProvider router={router} />
      </>
   )
}

export default App
