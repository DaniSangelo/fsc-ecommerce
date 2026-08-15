import * as firestore from 'firebase/firestore'
import { renderWithRedux } from '../../helpers/test.helpers'
import CategoriesOverview from './categories-overview.component'
import Category from '../../types/category.type'

const mockNavigate = jest.fn()
jest.mock('react-router-dom', () => {
  return {
    useNavigate: () => mockNavigate
  }
})
jest.mock('firebase/firestore')

describe('Categories overview', () => {
  it('should fetch and show categories', async () => {
    const mocketFirestore = firestore as any;
    mocketFirestore.getDocs.mockImplementation(async () => [
      {
        data(): Category {
          return {
            id: '1',
            displayName: 'Lorem ipsum',
            imageUrl: 'image_url',
            name: 'lorem-ipsum',
            products: [
              {
                id: '1',
                imageUrl: 'image_product_url',
                name: 'Notebook lenovo',
                price: 1000,
              }
            ]
          }
        }
      }
    ])

    mocketFirestore.collection.mockImplementation(() => ({
      withConverter: () => { }
    }))

    const { getByText, findByText } = renderWithRedux(<CategoriesOverview />, {})
    await findByText('Lorem ipsum')
    getByText('Notebook lenovo')
  })
})