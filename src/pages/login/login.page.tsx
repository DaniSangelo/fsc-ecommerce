import CustomButton from "../../components/custom-button/custom-button.component"
import CustomInput from "../../components/custom-input/custom-input.component"
import Header from "../../components/header/header.component"
import { LoginContainer, LoginContent, LoginHeadline, LoginInputContainer, LoginSubtitle } from "./login.styles"
import { BsGoogle } from "react-icons/bs"
import { FiLogIn } from "react-icons/fi"
import { useForm } from 'react-hook-form'
import InputErrorMessage from "../../components/input-error-message/input-error-message.component"
import validator from 'validator'
import { AuthError, AuthErrorCodes, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth"
import { auth, db, googleProvider } from "../../config/firebase.config"
import { addDoc, collection, getDocs, query, where } from "firebase/firestore"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Loading from "../../components/loading/loading.component"
import { useAppSelector } from "../../hooks/redux.hooks"

const GoogleIcon = BsGoogle as React.ComponentType<{ size?: number }>;
const LoginIcon = FiLogIn as React.ComponentType<{ size?: number }>;
interface LoginForm {
  email: string;
  password: string;
}

const Login = () => {
  const [isLoading, setIsLoading] = useState(false)
  const { formState: { errors }, handleSubmit, register, setError } = useForm<LoginForm>({
    mode: "onSubmit",
  })
  const navigate = useNavigate();
  const { isAuthenticated } = useAppSelector((rootReducer) => rootReducer.userReducer)

  useEffect(() => {
    if (isAuthenticated) navigate('/')
  }, [isAuthenticated, navigate])

  const handleSubmitClick = async (data: LoginForm) => {
    try {
      setIsLoading(true)
      await signInWithEmailAndPassword(auth, data.email, data.password)
    } catch (error) {
      const _error = error as AuthError
      if (_error.code === AuthErrorCodes.INVALID_LOGIN_CREDENTIALS) {
        return setError('password', { type: 'invalidCredentials', message: 'Credenciais inválidas' })
      }
    } finally {
      setIsLoading(false);
    }
  }

  const handleSignInWithGoogleClick = async () => {
    try {
      setIsLoading(true)
      const result = await signInWithPopup(auth, googleProvider)
      const querySnapshot = await getDocs(query(collection(db, 'users'), where('id', '==', result.user.uid)))
      const user = querySnapshot.docs[0]?.data();
      if (!user) {
        const displayName = result.user.displayName;

        await addDoc(collection(db, 'users'), {
          id: result.user.uid,
          email: result.user.email,
          firstName: displayName?.split(' ')[0],
          lastName: displayName?.slice(displayName.indexOf(' ') + 1),
          provider: 'google',
        })
      }
    } catch (error) {
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <Header />
      {isLoading ?? <Loading />}
      <LoginContainer>
        <LoginContent>
          <LoginHeadline>Entre com sua conta</LoginHeadline>
          <CustomButton startIcon={<GoogleIcon size={15} />} onClick={handleSignInWithGoogleClick}>
            Entrar com sua conta Google
          </CustomButton>
          <LoginSubtitle>Ou entre com seu e-mail</LoginSubtitle>
          <LoginInputContainer>
            <p>E-mail</p>
            <CustomInput {...register('email', {
              required: true, validate: (value) => {
                return validator.isEmail(value)
              }
            })} hasError={!!errors?.email} placeholder="Digite seu e-mail" />
            {errors?.email?.type === 'required' && <InputErrorMessage> E-mail é obrigatório </InputErrorMessage>}
            {errors?.email?.type === 'validate' && <InputErrorMessage> E-mail inválido </InputErrorMessage>}
            {errors?.password?.type === 'invalidCredentials' && <InputErrorMessage> {errors?.password?.message} </InputErrorMessage>}
          </LoginInputContainer>
          <LoginInputContainer>
            <p>Senha</p>
            <CustomInput type='password' {...register('password', { required: true })} hasError={!!errors?.password} placeholder="Digite sua senha" />
            {errors?.password?.type === 'required' && <InputErrorMessage> Senha é obrigatória</InputErrorMessage>}
            {errors?.password?.type === 'invalidCredentials' && <InputErrorMessage> {errors?.password?.message} </InputErrorMessage>}
          </LoginInputContainer>
          <CustomButton startIcon={<LoginIcon size={15} />} type="submit" onClick={() => handleSubmit(handleSubmitClick)()}>
            Entrar
          </CustomButton>
        </LoginContent>
      </LoginContainer>

    </>
  )
}

export default Login
