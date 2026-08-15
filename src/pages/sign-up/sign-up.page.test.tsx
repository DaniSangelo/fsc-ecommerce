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
    const submitButton = getByText('Criar conta', { selector: 'button'});
    userEvent.click(submitButton)

    await findByText('Nome é obrigatório')
    getByText('Sobrenome é obrigatório')
    getByText('Senha é obrigatório')
    getByText('E-mail é obrigatório')
  })
})