import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from "./components/layout/Layout"
import Home from "./components/Home/Home";
import Category from "./components/Category/Category";
import Register from "./components/Register/Register";
import Login from "./components/Login/Login";
import ProductDetails from './components/ProductDetails/ProductDetails';
import Electronics from './components/Category/Electronics/Electronics';

export default function App() {

  const routes = createBrowserRouter([
    {path: "" , element: <Layout /> , children: [
      {path: "" , element: <Home />},
      {path: "category" , element: <Category /> , children: [
        {path: ":categoryWord" , element: <Electronics />},
      ]},
      {path: "register" , element: <Register />},
      {path: "login" , element: <Login />},
      {path: "details/:id" , element: <ProductDetails />},
    ]}
  ])

  return (
    <>
      <RouterProvider router={routes}></RouterProvider>
    </>
  )
}
