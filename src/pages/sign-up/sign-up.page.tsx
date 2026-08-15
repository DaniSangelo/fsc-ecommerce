import { useForm } from "react-hook-form";
import CustomButton from "../../components/custom-button/custom-button.component";
import CustomInput from "../../components/custom-input/custom-input.component";
import Header from "../../components/header/header.component";
import { SignUpContainer, SignUpContent, SignUpHeadline, SignUpInputContainer } from "./sign-up.styles";
import { FiLogIn } from "react-icons/fi"
import validator from 'validator'
import InputErrorMessage from "../../components/input-error-message/input-error-message.component";
import { AuthError, AuthErrorCodes, createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../config/firebase.config";
import { addDoc, collection } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Loading from "../../components/loading/loading.component";
import { useAppSelector } from "../../hooks/redux.hooks";

const LoginIcon = FiLogIn as React.ComponentType<{ size?: number }>;
interface SignUpForm {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const SignUp = () => {
  const [isLoading, setIsLoading] = useState(false)
  const { register, formState: { errors }, handleSubmit, watch, setError } = useForm<SignUpForm>({
    mode: "onSubmit",
  })
  const navigate = useNavigate();
  const { isAuthenticated } = useAppSelector((rootReducer) => rootReducer.userReducer)

  useEffect(() => {
    if (isAuthenticated) navigate('/')
  }, [isAuthenticated, navigate])

  const handleSubmitClick = async (data: SignUpForm) => {
    try {
      setIsLoading(true)
      const userCredentials = await createUserWithEmailAndPassword(auth, data.email, data.password)
      await addDoc(collection(db, 'users'), {
        id: userCredentials.user.uid,
        email: userCredentials.user.email,
        firstName: data.firstName,
        lastName: data.lastName,
        provider: 'firebase'
      })
    } catch (error) {
      const _error = error as AuthError
      if (_error.code === AuthErrorCodes.EMAIL_EXISTS) {
        return setError('email', { type: 'alreadyInUse', message: "Este email já está sendo utilizado" })
      }
    } finally {
      setIsLoading(false)
    }
  }

  const watchPassword = watch('password')

  return (
    <>
      <Header />
      {isLoading && <Loading />}
      <SignUpContainer>
        <SignUpContent>
          <SignUpHeadline> Crie sua conta</SignUpHeadline>
          <SignUpInputContainer>
            <p>Nome</p>
            <CustomInput hasError={!!errors.firstName} {...register('firstName', { required: true, })} />
            {errors?.firstName?.type === 'required' && <InputErrorMessage> Nome é obrigatório </InputErrorMessage>}
          </SignUpInputContainer>
          <SignUpInputContainer>
            <p>Sobrenome</p>
            <CustomInput hasError={!!errors.lastName} {...register('lastName', { required: true, })} />
            {errors?.lastName?.type === 'required' && <InputErrorMessage> Sobrenome é obrigatório </InputErrorMessage>}
          </SignUpInputContainer>
          <SignUpInputContainer>
            <p>Email</p>
            <CustomInput placeholder="Digite seu e-mail" hasError={!!errors.email} {...register('email', { required: true, validate: (value) => { return validator.isEmail(value) } })} />
            {errors?.email?.type === 'required' && <InputErrorMessage> E-mail é obrigatório </InputErrorMessage>}
            {errors?.email?.type === 'validate' && <InputErrorMessage> E-mail inválido </InputErrorMessage>}
            {errors?.email?.type === 'alreadyInUse' && <InputErrorMessage> {errors?.email?.message} </InputErrorMessage>}
          </SignUpInputContainer>
          <SignUpInputContainer>
            <p>Senha</p>
            <CustomInput placeholder="Digite sua senha" hasError={!!errors.password} {...register('password', { required: true, minLength: 6 })} type='password' />
            {errors?.password?.type === 'required' && <InputErrorMessage> Senha é obrigatório </InputErrorMessage>}
            {errors?.password?.type === 'minLength' && <InputErrorMessage> Senha precisa ter no mínimo seis caracteres </InputErrorMessage>}
          </SignUpInputContainer>
          <SignUpInputContainer>
            <p>Confirme sua senha</p>
            <CustomInput placeholder="Digite novamente sua senha" hasError={!!errors.confirmPassword} {...register('confirmPassword', { required: true, minLength: 6, validate: (value) => { return value === watchPassword } })} type='password' />
            {errors?.confirmPassword?.type === 'required' && <InputErrorMessage> Confirmação de senha é obrigatória </InputErrorMessage>}
            {errors?.confirmPassword?.type === 'validate' && <InputErrorMessage> Senhas informadas não são iguais </InputErrorMessage>}
          </SignUpInputContainer>
          <CustomButton
            startIcon={<LoginIcon size={18} />}
            type="submit"
            onClick={() => handleSubmit(handleSubmitClick)()}>
            Criar conta
          </CustomButton>
        </SignUpContent>
      </SignUpContainer>
    </>
  );
}

export default SignUp;
