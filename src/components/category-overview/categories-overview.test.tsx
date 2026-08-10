import { renderWithRedux } from "../../helpers/test.helpers"
import Category from "../../types/category.type"
import CategoryOverview from "./category-overview.component"

describe('Categories overview', () => {
  it('should show correct category and its products', () => {
    const category: Category = {
      displayName: 'Lorem ipsum',
      name: 'Lorem ipsum',
      id: '1',
      imageUrl: 'category_image_url',
      products: [
        {
          id: '1',
          imageUrl: 'image_product_url',
          name: 'Abajour xiomi',
          price: 480,
        },
        {
          id: '2',
          imageUrl: 'image_product_url',
          name: 'Notebook lenovo',
          price: 10000,
        },
        {
          id: '3',
          imageUrl: 'image_product_url',
          name: 'Monitor AOC',
          price: 1200,
        },
        {
          id: '4',
          imageUrl: 'image_product_url',
          name: 'Smartphone Motorola',
          price: 4400,
        },
        {
          id: '5',
          imageUrl: 'image_product_url',
          name: 'Lampada inteligente',
          price: 200,
        },
        {
          id: '6',
          imageUrl: 'image_product_url',
          name: 'Mouse logitech',
          price: 100,
        }
      ]
    }
    const { getByText, queryByText } = renderWithRedux(<CategoryOverview category={category}/>, {})
    getByText(/lorem ipsum/i)
    getByText('Abajour xiomi')
    getByText('Notebook lenovo')
    getByText('Monitor AOC')
    getByText('Smartphone Motorola')
    expect(queryByText('Mouse logitech')).toBeNull()
    expect(queryByText('Lampada inteligente')).toBeNull()
  })
})