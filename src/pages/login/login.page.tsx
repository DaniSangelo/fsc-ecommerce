import Header from "../../components/header/header.component"
import { LoginContainer, LoginContent, LoginHeadline, LoginInputContainer, LoginSubtitle } from "./login.styles"

const Login = () => {
  return (
    <>
      <Header />
      <LoginContainer>
        <LoginContent>
          <LoginHeadline>Entre com sua conta</LoginHeadline>
          {/* Button */}
          <LoginSubtitle>Ou entre com seu e-mail</LoginSubtitle>
          <LoginInputContainer>
            {/* Emailinput */}
          </LoginInputContainer>
          <LoginInputContainer>
            {/* Passwordinput */}
          </LoginInputContainer>
        </LoginContent>
      </LoginContainer>
    </>
  )
}

export default Login