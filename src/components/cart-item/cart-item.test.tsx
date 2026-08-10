import { renderWithRedux } from "../../helpers/test.helpers"
import CartProduct from "../../types/cart.types"
import CartItem from "./cart-item.component"

describe('Cart item', () => {
  it('should show correct cart item', () => {
    const cartItem: CartProduct = {
      id: '1',
      imageUrl: 'image_product_url',
      name: 'Notebook lenovo',
      price: 1000,
      quantity: 3
    }

    const { getByLabelText, getByText } = renderWithRedux(<CartItem product={cartItem}/>, {})
    getByText('Notebook lenovo')
    getByText('R$ 1.000,00')
    getByLabelText('Increase quantity of Notebook lenovo')
  })
})