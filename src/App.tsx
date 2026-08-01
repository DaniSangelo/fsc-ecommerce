import { FunctionComponent } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/home/home.page"
import Login from "./pages/login/login.page"
import SignUp from "./pages/sign-up/sign-up.page"
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "./config/firebase.config"

const App: FunctionComponent = () => {
  onAuthStateChanged(auth, (user) => {
    console.log(user)
  })

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App