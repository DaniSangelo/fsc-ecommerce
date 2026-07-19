import { useNavigate } from 'react-router-dom';
import { HeaderContainer, HeaderItem, HeaderItems, HeaderTitle } from './header.styles';
import { BsCart3 } from 'react-icons/bs'

const CartIcon = BsCart3 as React.ComponentType<{ size?: number }>;

const Header = () => {
  const navigate = useNavigate();
  const handleLoginClick = () => {
    navigate('/login')
  }

  const handleSignUpClick = () => {
    navigate('/signup')
  }

  return (
    <HeaderContainer>
      <HeaderTitle>CLUB CLOTHING</HeaderTitle>
      <HeaderItems>
        <HeaderItem>Explorar</HeaderItem>
        <HeaderItem onClick={handleLoginClick}>Login</HeaderItem>
        <HeaderItem onClick={handleSignUpClick}>Criar conta</HeaderItem>
        <HeaderItem>
          <CartIcon size={25} />
          <p style={{ marginLeft: 5 }}>5</p>
        </HeaderItem>
      </HeaderItems>
    </HeaderContainer>
  );
}

export default Header;