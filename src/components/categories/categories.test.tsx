import * as firestore from 'firebase/firestore'
import { renderWithRedux } from '../../helpers/test.helpers'
import Categories from './categories.component'

const mockNavigate = jest.fn()
jest.mock('react-router-dom', () => {
  return {
    useNavigate: () => mockNavigate
  }
})
jest.mock('firebase/firestore')

describe('Categories', () => {
  it('should fetch and show categories', async () => {
    const mocketFirestore = firestore as any;
    mocketFirestore.getDocs.mockImplementation(async () => [
      {
        data() {
          return {
            id: '1',
            displayName: 'Lorem ipsum',
            imageUrl: 'image_url',
            name: 'lorem-ipsum',
            products: []
          }
        }
      }
    ])

    mocketFirestore.collection.mockImplementation(() => ({
      withConverter: () => { }
    }))

    const { getByText, findByText } = renderWithRedux(<Categories />, {})
    await findByText('Lorem ipsum')
    getByText(/explorar/i)
  })
})