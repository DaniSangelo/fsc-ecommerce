import Header from "./header.component"
import { renderWithRedux } from "../../helpers/test.helpers"

const mockNavigate = jest.fn()
jest.mock('react-router-dom', () => {
  return {
    useNavigate: () => mockNavigate
  }
})

describe('Header', () => {
  let baseState: any;
  beforeEach(() => {
    baseState = {
      userReducer: {
        isAuthenticated: false,
      }
    } as any;
  });
  
  it('should show sign out button if user is authenticated', () => {
    baseState.userReducer.isAuthenticated = true
    const { getByText } = renderWithRedux(<Header />, {
      preloadedState: baseState
    })
    getByText('Sair')
  })

  it('should show sign in and sign up button if user is not authenticated', () => {
    baseState.userReducer.isAuthenticated = false
    const { getByText } = renderWithRedux(<Header />, {
      preloadedState: baseState,
    })
    getByText('Criar conta')
    getByText('Login')
  })
})