import userEvent from "@testing-library/user-event"
import { renderWithRedux } from "../../helpers/test.helpers"
import Login from "./login.page"
import * as firebaseAuth from 'firebase/auth'

const mockNavigate = jest.fn()
jest.mock('react-router-dom', () => {
  return {
    useNavigate: () => mockNavigate
  }
})

jest.mock('firebase/auth')

describe('Login', () => {
  it('should show error when trying to submit without filling all required fields', async () => {
    const { getByText, findByText } = renderWithRedux(<Login />, {})
    const submitButton = getByText('Entrar')
    userEvent.click(submitButton)
    await findByText(/E-mail é obrigatório/i)
    getByText(/Senha é obrigatória/i)
  })

  it('should show error if email is not valid', async () => {
    const { getByText, findByText, getByPlaceholderText } = renderWithRedux(<Login />, {})
    const emailInput = getByPlaceholderText(/digite seu e-mail/i)
    userEvent.type(emailInput, 'invalid_email.com')
    const submitButton = getByText('Entrar')
    userEvent.click(submitButton)
    await findByText(/E-mail inválido/i)
  })

  it('should show error if email is not found', async () => {
    const mockFirebaseAuth = firebaseAuth as any;
    mockFirebaseAuth.signInWithEmailAndPassword.mockImplementation(() => Promise.reject({ code: firebaseAuth.AuthErrorCodes.INVALID_LOGIN_CREDENTIALS }))
    const { getByText, findAllByText, getByPlaceholderText } = renderWithRedux(<Login />, {})

    const emailInput = getByPlaceholderText(/digite seu e-mail/i)
    userEvent.type(emailInput, 'dps@mail.com')

    const passwordInput = getByPlaceholderText(/digite sua senha/i)
    userEvent.type(passwordInput, '123456789')

    const submitButton = getByText('Entrar')
    userEvent.click(submitButton)

    const errors = await findAllByText(/Credenciais inválidas/i)
    expect(errors).toHaveLength(2)
    expect(errors[0]).toBeInTheDocument();
  })
})
