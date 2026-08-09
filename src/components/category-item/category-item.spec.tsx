import { render } from "@testing-library/react"
import CategoryItem from "./category-item.component"
import Category from "../../types/category.type"

const mockNavigate = jest.fn()
jest.mock('react-router-dom', () => {
  return {
    useNavigate: () => mockNavigate
  }
})

describe('Category item', () => {
  it('should render category correctly', () => {
    const category: Category = {
      id: '1',
      displayName: 'Lorem ipsum',
      imageUrl: 'image_url',
      name: 'lorem-ipsum',
      products: []
    }
    const { getByText } = render(
      <CategoryItem category={category} />
    )
    getByText('Lorem ipsum')
    getByText('Explorar')
  })
})