import * as firestore from 'firebase/firestore'
import { renderWithRedux } from '../../helpers/test.helpers'
import Category from '../../types/category.type'
import CategoryDetails from './category-details.component'

const mockNavigate = jest.fn()
jest.mock('react-router-dom', () => {
  return {
    useNavigate: () => mockNavigate
  }
})
jest.mock('firebase/firestore')

describe('Category details', () => {
  it('should fetch and show categories and its products', async () => {
    const mocketFirestore = firestore as any;
    mocketFirestore.getDocs.mockImplementation(async () => ({
      docs: [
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
      ]
    }))

    mocketFirestore.collection.mockImplementation(() => ({
      withConverter: () => { }
    }))
    mocketFirestore.query.mockImplementation(() => { })
    mocketFirestore.where.mockImplementation(() => { })

    const { getByText, findByText } = renderWithRedux(<CategoryDetails categoryId='1' />, {})
    await findByText('Explorar Lorem ipsum')
    getByText('Notebook lenovo')
  })
})