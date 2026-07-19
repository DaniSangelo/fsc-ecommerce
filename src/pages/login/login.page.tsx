import CustomButton from "../../components/custom-button/custom-button.component"
import CustomInput from "../../components/custom-input/custom-input.component"
import Header from "../../components/header/header.component"
import { LoginContainer, LoginContent, LoginHeadline, LoginInputContainer, LoginSubtitle } from "./login.styles"
import { BsGoogle } from "react-icons/bs"
import { FiLogIn } from "react-icons/fi"
import { useForm } from 'react-hook-form'
import InputErrorMessage from "../../components/input-error-message/input-error-message.component"
import validator from 'validator'

const GoogleIcon = BsGoogle as React.ComponentType<{ size?: number }>;
const LoginIcon = FiLogIn as React.ComponentType<{ size?: number }>;

const Login = () => {
  const { formState: { errors }, handleSubmit, register } = useForm({
    mode: "onSubmit",
  })
  const handleSubmitClick = (data: unknown) => {
    console.log(data)
    console.log(errors)
  }

  return (
    <>
      <Header />
      <LoginContainer>
        <LoginContent>
          <LoginHeadline>Entre com sua conta</LoginHeadline>
          <CustomButton startIcon={<GoogleIcon size={15} />}>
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
          </LoginInputContainer>
          <LoginInputContainer>
            <p>Senha</p>
            <CustomInput {...register('password', { required: true })} hasError={!!errors?.password} placeholder="Digite sua senha" />
            {errors?.password?.type === 'required' && <InputErrorMessage> Senha é obrigatória</InputErrorMessage>}
          </LoginInputContainer>
          <CustomButton startIcon={<LoginIcon size={15} />} onClick={() => handleSubmit(handleSubmitClick)()}>
            Entrar
          </CustomButton>
        </LoginContent>
      </LoginContainer>
    </>
  )
}

export default Login