import Header from "./header.component"
import { renderWithRedux } from "../../helpers/test.helpers"

const mockNavigate = jest.fn()
jest.mock('react-router-dom', () => {
  return {
    useNavigate: () => mockNavigate
  }
})

describe('Header', () => {
  let baseUserState: any;
  let baseCartState: any;

  beforeEach(() => {
    baseUserState = {
      userReducer: {
        isAuthenticated: false,
      }
    } as any;

    baseCartState = {
      cartReducer: {
        products: [
          {
            id: '1',
            imageUrl: 'image_product_url',
            name: 'Notebook lenovo',
            price: 1000,
            quantity: 3
          },
          {
            id: '2',
            imageUrl: 'image_product_url',
            name: 'Mouse logitech',
            price: 100,
            quantity: 2
          },
        ]
      } as any
    }
  });

  it('should show sign out button if user is authenticated', () => {
    baseUserState.userReducer.isAuthenticated = true
    const { getByText } = renderWithRedux(<Header />, {
      preloadedState: baseUserState
    })
    getByText('Sair')
  })

  it('should show sign in and sign up button if user is not authenticated', () => {
    baseUserState.userReducer.isAuthenticated = false
    const { getByText } = renderWithRedux(<Header />, {
      preloadedState: baseUserState,
    })
    getByText('Criar conta')
    getByText('Login')
  })

  it('should show correct cart products count', () => {

    const { getByText } = renderWithRedux(<Header />, {
      preloadedState: baseCartState,
    })
    getByText('5')
  })
})