import { useNavigate } from 'react-router-dom';
import { HeaderContainer, HeaderItem, HeaderItems, HeaderTitle } from './header.styles';
import { BsCart3 } from 'react-icons/bs'
import { signOut } from 'firebase/auth';
import { auth } from '../../config/firebase.config';
import { useAppSelector } from '../../hooks/redux.hooks';
import { toggleCart } from '../../store/reducers/cart/cart.actions';
import { useDispatch } from 'react-redux';
import { selectProductsCount } from '../../store/reducers/cart/cart-selectors';
import { logoutUser } from '../../store/toolkit/user/user.slice'

const CartIcon = BsCart3 as React.ComponentType<{ size?: number }>;

const Header = () => {
  const { isAuthenticated } = useAppSelector((rootReducer) => rootReducer.userReducer)
  const productsCount = useAppSelector(selectProductsCount);
  const dispatch = useDispatch();

  const handleCartClick = () => {
    dispatch(toggleCart())
  }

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

  const handleSignOutClick = async () => {
    dispatch(logoutUser())
    await signOut(auth)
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
        {
          isAuthenticated && (
            <HeaderItem onClick={handleSignOutClick}>Sair</HeaderItem>
          )
        }
        <HeaderItem onClick={handleCartClick}>
          <CartIcon size={25} />
          <p style={{ marginLeft: 5 }}>{productsCount}</p>
        </HeaderItem>
      </HeaderItems>
    </HeaderContainer>
  );
}

export default Header;
