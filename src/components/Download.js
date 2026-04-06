import React from 'react'
import styled from 'styled-components'
import { polices } from '../untils/police'

const ButtonContainer = styled.div`
  text-align: center;
`

const Button = styled.a`
  text-decoration: none;
  font-family: ${polices.main};
  font-weight: 500;
  padding: ${(props) => (props.padding ? props.padding : '0.75rem 1.5rem')};
  border-radius: 0.5rem;
  color: ${(props) => props.color};
  background-color: ${(props) => props.bgColor};
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-block;

  ${(props) =>
    props.hovering &&
    `
    &:hover {
   ${props.hovering}
    }
    `}
`

const Icone = styled.i`
  margin-right: 0.5em;
`

function Download({ icone, title, color, bgColor, hovering, padding }) {
  return (
    <React.Fragment>
      <ButtonContainer>
        <Button
          color={color}
          bgColor={bgColor}
          href="/telechager"
          hovering={hovering}
          padding={padding}
        >
          {icone && <Icone className={icone} />} {title}
        </Button>
      </ButtonContainer>
    </React.Fragment>
  )
}

export default Download
