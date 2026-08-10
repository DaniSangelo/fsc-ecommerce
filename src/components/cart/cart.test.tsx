import userEvent from "@testing-library/user-event"
import { renderWithRedux } from "../../helpers/test.helpers"
import Cart from "./cart.component"

const mockNavigate = jest.fn()
jest.mock('react-router-dom', () => {
  return {
    useNavigate: () => mockNavigate
  }
})

describe('Cart', () => {
  it('should show correctly cart products', () => {
    const { getByText } = renderWithRedux(<Cart />, {
      preloadedState: {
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
        }
      } as any
    })
    getByText(/notebook lenovo/i)
    getByText('R$ 1.000,00')
    getByText(/mouse logitech/i)
    getByText('R$ 100,00')
  })

  it('should show message for empty cart', () => {
    const { getByText, queryByText } = renderWithRedux(<Cart />, {
      preloadedState: {
        cartReducer: {
          products: []
        }
      } as any
    })

    getByText('Seu carrinho está vazio!')
    expect(queryByText('Ir para o checkout')).toBeNull()
  })

  it('should increase product qty on increase click', () => {
    const { getByLabelText, getByText } = renderWithRedux(<Cart />, {
      preloadedState: {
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
            }
          ]
        }
      } as any
    })

    const increaseButton = getByLabelText('Increase quantity of Notebook lenovo')
    userEvent.click(increaseButton)
    getByText('4')
    getByText('Total: R$ 4.200,00')
  })

  it('should decrease product qty on decrease click', () => {
    const { getByLabelText, getByText } = renderWithRedux(<Cart />, {
      preloadedState: {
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
              quantity: 3
            }
          ]
        }
      } as any
    })

    const decreaseButton = getByLabelText('Decrease quantity of Notebook lenovo')
    userEvent.click(decreaseButton)
    getByText('2')
    getByText('Total: R$ 2.300,00')
  })

  it('should remove product from cart on decrease click if qty is <= 1', () => {
    const { getByLabelText, queryByText } = renderWithRedux(<Cart />, {
      preloadedState: {
        cartReducer: {
          products: [
            {
              id: '1',
              imageUrl: 'image_product_url',
              name: 'Notebook lenovo',
              price: 1000,
              quantity: 1
            },
          ]
        }
      } as any
    })

    const decreaseButton = getByLabelText('Decrease quantity of Notebook lenovo')
    userEvent.click(decreaseButton)
    expect(queryByText('Notebook lenovo')).toBeNull()
  })

  it('should remove product from cart on remove button click', () => {
    const { getByLabelText, queryByText } = renderWithRedux(<Cart />, {
      preloadedState: {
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
              quantity: 22
            }
          ]
        }
      } as any
    })

    const removeButton = getByLabelText('Remove Notebook lenovo from the cart')
    userEvent.click(removeButton)
    expect(queryByText('Notebook lenovo')).toBeNull()
  })
})