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
import { loginUser, logoutUser } from "./store/reducers/user/user.actions"
import { useAppDispatch } from "./hooks/redux.hooks"

const App: FunctionComponent = () => {
  const [isInitializing, setIsInitializing] = useState(true)
  const dispatch = useAppDispatch()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        dispatch(logoutUser())
        setIsInitializing(false)
        return
      }

      try {
        const querySnapshot = await getDocs(query(collection(db, 'users').withConverter(userConverter), where('id', '==', user.uid)))
        const userFromFirestore = querySnapshot.docs[0]?.data()
        if (userFromFirestore) dispatch(loginUser(userFromFirestore))
      } finally {
        setIsInitializing(false)
      }
    })

    return unsubscribe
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
