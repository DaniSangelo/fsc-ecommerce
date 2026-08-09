import { render } from "@testing-library/react"
import Loading from "./loading.component"

describe('Loading', () => {
  it('should', () => {
    const { getByText } = render(<Loading message={'Aguarde...'}/>)
    getByText('Aguarde...')
  })
})