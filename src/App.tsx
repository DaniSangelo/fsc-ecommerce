import { FunctionComponent, useEffect, useState } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/home/home.page"
import Login from "./pages/login/login.page"
import SignUp from "./pages/sign-up/sign-up.page"
import { onAuthStateChanged } from "firebase/auth"
import { auth, db } from "./config/firebase.config"
import { collection, getDocs, query, where } from "firebase/firestore"
import { userConverter } from "./mapper/firestore.converter"
import Loading from "./components/loading/loading.component"
import Explore from "./pages/explore/explore.page"
import CategoryDetailsPage from "./pages/category-details/category-details.page"
import Cart from "./components/cart/cart.component"
import CheckoutPage from "./pages/checkout/checkout.page"
import Authentication from "./guards/authentication/authentication.guard"
import PaymentConfirmationPage from "./pages/payment-confirmation/payment-confirmation.page"
import { useDispatch, useSelector } from "react-redux"
import { loginUser, logoutUser } from "./store/reducers/user/user.action"

const App: FunctionComponent = () => {
  const [isInitializing, setIsInitializing] = useState(true)
  const dispatch = useDispatch()
  const { isAuthenticated } = useSelector((rootReducer: any) => rootReducer.userReducer)

  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      const isSigningOut = isAuthenticated && !user
      if (isSigningOut) {
        dispatch(logoutUser())
        return setIsInitializing(false)
      }
  
      const isSigningIn = !isAuthenticated && user
      if (isSigningIn) {
        const querySnapshot = await getDocs(query(collection(db, 'users').withConverter(userConverter), where('id', '==', user.uid)))
        const userFromFirestore = querySnapshot.docs[0]?.data()
        dispatch(loginUser(userFromFirestore))
        return setIsInitializing(false)
      }
  
      setIsInitializing(false)
    })
  }, [dispatch])

  if (isInitializing) return <Loading />
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/category/:id" element={<CategoryDetailsPage />} />
        <Route path="/checkout" element={<Authentication><CheckoutPage /></Authentication>} />
        <Route
          path="/payment-confirmation"
          element={<PaymentConfirmationPage />}
        />
      </Routes>
      <Cart />
    </BrowserRouter>
  )
}

export default App