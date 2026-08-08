import { FunctionComponent, ReactNode, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/header/header.component";
import Loading from "../../components/loading/loading.component";
import { useSelector } from "react-redux";

interface AuthenticationProps {
  children?: ReactNode
}

const Authentication: FunctionComponent<AuthenticationProps> = ({ children }) => {
  const { isAuthenticated } = useSelector((rootReducer: any) => rootReducer.userReducer)
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      setTimeout(() => {
        navigate('/login')
      }, 4000)
    }
  }, [isAuthenticated])

  if (!isAuthenticated) {
    return <>
      <Header />
      <Loading message="Você precisa estar autenticado para acessar essa página. Você será redirecionado para a página de login em instantes..." />
    </>
  }

  return (
    <>
      {children}
    </>
  );
}

export default Authentication;