import styled from "styled-components";
import Colors from "../../theme/theme.colors";

export const HeaderContainer = styled.div`
  background-color: ${Colors.background.dark};
  display: flex;
  color: ${Colors.text.white};
  padding: 20px;
  justify-content: space-between;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    justify-content: center;
  };
`

export const HeaderItems = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-evenly;
  }
`

export const HeaderTitle = styled.h2`
  font-weight: bold;
  font-size: 1.5rem;

  &:hover {
    cursor: pointer;
  }

  @media (max-width: 768px) {
    margin-bottom: 16px;
  };
`

export const HeaderItem = styled.div`
  font-weight: 600;
  display: flex;
  font-size: 1rem;
  align-items: center;

  &:nth-child(1),
  &:nth-child(2),
  &:nth-child(3) {
    margin-right: 40px;
    @media (max-width: 768px) {
      margin-right: 0;
    }
  }

  &:hover {
    cursor: pointer;
  }

`