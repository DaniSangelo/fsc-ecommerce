import userEvent from "@testing-library/user-event"
import { renderWithRedux } from "../../helpers/test.helpers"
import SignUp from "./sign-up.page"

const mockNavigate = jest.fn()
jest.mock('react-router-dom', () => {
  return {
    useNavigate: () => mockNavigate
  }
})

describe('Sign up page', () => {
  it('should show error when trying to submit without filling all required fields', async () => {
    const { getByText, findByText } = renderWithRedux(<SignUp />, {})
    const submitButton = getByText('Criar conta', { selector: 'button' });
    await userEvent.click(submitButton)

    await findByText('Nome é obrigatório')
    getByText('Sobrenome é obrigatório')
    getByText('Senha é obrigatório')
    getByText('E-mail é obrigatório')
  })

  it('should show error when filling an invalid email', async () => {
    const { getByText, findByText, getByPlaceholderText } = renderWithRedux(<SignUp />, {})
    const emailInput = getByPlaceholderText(/digite seu e-mail/i)
    await userEvent.type(emailInput, 'invalid_email.com')
    const submitButton = getByText('Criar conta', { selector: 'button' });
    await userEvent.click(submitButton)

    await findByText(/E-mail inválido/i)
  })

  it('should show error when password and confirmation password are different', async () => {
    const { getByText, findByText, getByPlaceholderText } = renderWithRedux(<SignUp />, {})
    const passwordInput = getByPlaceholderText(/digite sua senha/i)
    const passwordConfirmationInput = getByPlaceholderText(/digite novamente sua senha/i)

    await userEvent.type(passwordInput, 'invalid_email.com')
    await userEvent.type(passwordConfirmationInput, '123456.com')

    const submitButton = getByText('Criar conta', { selector: 'button' });
    await userEvent.click(submitButton)

    await findByText(/Senhas informadas não são iguais/i)
  })

  it('should show error when no filling confirmation password field', async () => {
    const { getByText, findByText, getByPlaceholderText } = renderWithRedux(<SignUp />, {})
    const passwordInput = getByPlaceholderText(/digite sua senha/i)
    const passwordConfirmationInput = getByPlaceholderText(/digite novamente sua senha/i)

    await userEvent.type(passwordInput, 'invalid_email.com')
    await userEvent.clear(passwordConfirmationInput)

    const submitButton = getByText('Criar conta', { selector: 'button' });
    await userEvent.click(submitButton)

    await findByText(/Confirmação de senha é obrigatória/i)
  })

  it('should show error when password field is < 6', async () => {
    const { getByText, findByText, getByPlaceholderText } = renderWithRedux(<SignUp />, {})
    const passwordInput = getByPlaceholderText(/digite sua senha/i)

    await userEvent.type(passwordInput, 'inv')

    const submitButton = getByText('Criar conta', { selector: 'button' });
    await userEvent.click(submitButton)

    await findByText(/Senha precisa ter no mínimo seis caracteres/i)
  })

  it('should show error when password field is < 6', async () => {
    const { getByText, findByText, getByPlaceholderText } = renderWithRedux(<SignUp />, {})
    const passwordInput = getByPlaceholderText(/digite sua senha/i)

    await userEvent.type(passwordInput, 'inv')

    const submitButton = getByText('Criar conta', { selector: 'button' });
    await userEvent.click(submitButton)

    await findByText(/Senha precisa ter no mínimo seis caracteres/i)
  })
})