import { Toaster } from "react-hot-toast"
import { Route, Routes } from "react-router-dom"
import Add from "./pages/Add"
import Edit from "./pages/Edit"
import Layout from "./layouts/Layout"
import Login from "./pages/Login"
import Register from "./pages/Register"
import HomePage from "./pages/HomePage"

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/task/add" element={<Add />} />
          <Route path="/task/edit/:id" element={<Edit />} />
          <Route path="/task/login" element={<Login />} />
          <Route path="/task/register" element={<Register />} />
        </Route>
      </Routes>
      <Toaster />
    </>
  )
}

export default App
