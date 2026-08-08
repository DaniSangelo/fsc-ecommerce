import { useNavigate } from 'react-router-dom';
import { HeaderContainer, HeaderItem, HeaderItems, HeaderTitle } from './header.styles';
import { BsCart3 } from 'react-icons/bs'
import { useContext } from 'react';
import { CartContext } from '../../contexts/cart.context';
import { useDispatch, useSelector } from 'react-redux';
import { signOut } from 'firebase/auth';
import { auth } from '../../config/firebase.config';
import { logoutUser } from '../../store/reducers/user/user.action';

const CartIcon = BsCart3 as React.ComponentType<{ size?: number }>;

const Header = () => {
  const { isAuthenticated } = useSelector((rootReducer: any) => rootReducer.userReducer)
  const {toggleCart, productsCount } = useContext(CartContext)
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const handleLoginClick = () => {
    navigate('/login')
  }

  const handleSignUpClick = () => {
    navigate('/signup')
  }

  const handleLogoClick = () => {
    navigate('/')
  }

  const handleExploreClick = () => {
    navigate('/explore')
  }

  const handleSignOutClick = () => {
    dispatch(logoutUser())
    signOut(auth)
  }

  return (
    <HeaderContainer>
      <HeaderTitle onClick={handleLogoClick}>CLUB CLOTHING</HeaderTitle>
      <HeaderItems>
        <HeaderItem onClick={handleExploreClick}>Explorar</HeaderItem>
        {!isAuthenticated && (
          <>
            <HeaderItem onClick={handleLoginClick}>Login</HeaderItem>
            <HeaderItem onClick={handleSignUpClick}>Criar conta</HeaderItem>
          </>
        )
        }
        {isAuthenticated && (
          <HeaderItem onClick={handleSignOutClick}>Sair</HeaderItem>
        )
        }
        <HeaderItem onClick={toggleCart}>
          <CartIcon size={25} />
          <p style={{ marginLeft: 5 }}>{ productsCount }</p>
        </HeaderItem>
      </HeaderItems>
    </HeaderContainer>
  );
}

export default Header;