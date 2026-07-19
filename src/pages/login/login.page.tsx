import CustomButton from "../../components/custom-button/custom-button.component"
import Header from "../../components/header/header.component"
import { LoginContainer, LoginContent, LoginHeadline, LoginInputContainer, LoginSubtitle } from "./login.styles"
import { BsGoogle } from "react-icons/bs"
import { FiLogIn } from "react-icons/fi"

const GoogleIcon = BsGoogle as React.ComponentType<{ size?: number }>;
const LoginIcon = FiLogIn as React.ComponentType<{ size?: number }>;

const Login = () => {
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
            {/* Emailinput */}
          </LoginInputContainer>
          <LoginInputContainer>
            {/* Passwordinput */}
          </LoginInputContainer>
          <CustomButton startIcon={<LoginIcon size={15} />}>
            Entrar
          </CustomButton>
        </LoginContent>
      </LoginContainer>
    </>
  )
}

export default Login