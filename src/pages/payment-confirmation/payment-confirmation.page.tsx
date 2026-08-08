import { useNavigate, useSearchParams } from "react-router-dom";
import Header from "../../components/header/header.component";
import { PaymentConfirmationContainer, PaymentConfirmationContent } from "./payment-confirmation.styles";
import { AiOutlineCheckCircle, AiOutlineCloseCircle, AiOutlineHome } from 'react-icons/ai';
import Colors from "../../theme/theme.colors";
import { useEffect } from "react";
import CustomButton from "../../components/custom-button/custom-button.component";
import { useDispatch } from "react-redux";
import { clearCartProducts } from "../../store/reducers/cart/cart.actions";

type IconProps = React.SVGProps<SVGSVGElement> & { size?: number };
const AiOutlineCheckCircleIcon = AiOutlineCheckCircle as React.ComponentType<IconProps>;
const AiOutlineCloseCircleIcon = AiOutlineCloseCircle as React.ComponentType<IconProps>;
const AiOutlineHomeIcon = AiOutlineHome as React.ComponentType<IconProps>;

const PaymentConfirmationPage = () => {
  const dispacth = useDispatch()
  const [searchParams] = useSearchParams()
  const status = searchParams.get('success')
  const navigate = useNavigate()

  useEffect(() => {
    if (status === 'true') {
      dispacth(clearCartProducts());
    }
  }, [status])

  const handleGoToHomePageClick = () => {
    navigate('/')
  }

  return (
    <>
      <Header />
      <PaymentConfirmationContainer>
        <PaymentConfirmationContent>
          {
            status === 'true' && (
              <>
                <AiOutlineCheckCircleIcon size={120} color={Colors.success} />
                <p> Compra finalizada com sucesso!</p>
              </>
            )
          }
          {
            status === 'false' && (
              <>
                <AiOutlineCloseCircleIcon size={120} color={Colors.error} />
                <p> Ocorreu um erro ao finalizar sua compra. Por favor, tente novamente. </p>
              </>
            )
          }
          <CustomButton
            startIcon={<AiOutlineHomeIcon />}
            onClick={handleGoToHomePageClick}>
            Ir para a Página Inicial
          </CustomButton>
        </PaymentConfirmationContent>
      </PaymentConfirmationContainer>
    </>
  );
}

export default PaymentConfirmationPage;