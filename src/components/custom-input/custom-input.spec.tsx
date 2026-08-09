import { render } from '@testing-library/react'
import CustomInput from './custom-input.component'
import Colors from '../../theme/theme.colors'
import userEvent from '@testing-library/user-event'

describe('Custom input', () => {

  it('should render with error if hasError is true', () => {
    const { getByPlaceholderText } = render(<CustomInput placeholder='Lorem ipsum' hasError={true}/>)
    const input = getByPlaceholderText('Lorem ipsum')
    expect(input).toHaveStyle({
      border: `2px solid ${Colors.error}`
    })
  })

  it('should render with error if hasError is false', () => {
    const { getByPlaceholderText } = render(<CustomInput placeholder='Lorem ipsum' hasError={false}/>)
    const input = getByPlaceholderText('Lorem ipsum')
    expect(input).toHaveStyle({
      border: `none`
    })
  })

  it('should change value when user types', () => {
    const { getByDisplayValue, getByPlaceholderText } = render(<CustomInput placeholder='Lorem ipsum' hasError={false}/>)
    const input = getByPlaceholderText('Lorem ipsum')
    userEvent.type(input, 'Dolor sit')
    getByDisplayValue('Dolor sit')
  })
})