import React from 'react'
import { createBrowserRouter,RouterProvider,Router } from "react-router-dom"
import Home from  './Pages/Home'
import Navbar from './components/Navbar'

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Navbar />
        <Home />
      </>
    ),
  },
 
]);

function App() {

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
