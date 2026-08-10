import { renderWithRedux } from "../../helpers/test.helpers"
import Checkout from "./checkout.component"

describe('Checkout', () => {
  it('should show correct products and total price', () => {
    const { getByText } = renderWithRedux(<Checkout />, {
      preloadedState: {
        cartReducer: {
          products: [
            {
              id: '1',
              imageUrl: 'image_product_url',
              name: 'Abajour xiomi',
              price: 480,
              quantity: 1,
            },
            {
              id: '2',
              imageUrl: 'image_product_url',
              name: 'Notebook lenovo',
              price: 10000,
              quantity: 1,
            },
            {
              id: '3',
              imageUrl: 'image_product_url',
              name: 'Monitor AOC',
              price: 1200,
              quantity: 2,
            }
          ]
        }
      } as any
    })
    getByText(/Abajour/i)
    getByText('R$ 480,00')
    getByText(/Monitor AOC/i)
    getByText('Total: R$ 12.880,00')
    getByText('Finalizar compra')
    getByText('Checkout')
  })

  it('should show empty message if cart is empty and no show checkout button', () => {
    const { getByText, queryByText } = renderWithRedux(<Checkout />, {
      preloadedState: {
        cartReducer: {
          products: []
        }
      } as any
    })

    getByText('Seu carrinho está vazio')
    expect(queryByText('Finalizar compra')).toBeNull()
  })
})