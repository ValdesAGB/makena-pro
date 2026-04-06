import React from 'react'
import { nosServicesHomePageElements } from '../data'
import styled from 'styled-components'
import { polices } from '../untils/police'
import { colors } from '../untils/color'

const Container = styled.div`
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: translateY(-6px);
  }
`

const Content = styled.div`
  padding: 1.5rem;
  border-radius: 0.75rem;
  align-items: center;
  flex-direction: column;
  display: flex;
  background-color: rgb(249 250 251 / var(--tw-bg-opacity, 1));
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);

  ${Container}:hover & {
    box-shadow: 1px 5px 10px rgb(203, 211, 219);
    border-radius: 0rem;
  }
`

const Link = styled.a`
  text-decoration: none;
`

const Icone = styled.i`
  font-size: 2.5em;
  color: ${(props) => props.color};
  margin-bottom: 0.75rem;
  display: inline-block;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);

  ${Container}:hover & {
    transform: scale(1.2);
  }
`

const Description = styled.p`
  font-family: ${polices.main};
  color: ${colors.main};
  font-weight: 500;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);

  ${Container}:hover & {
    color: ${colors.second};
  }
`

function HomePageServiceList({ id, icone, iconeColor, description, href }) {
  return (
    <React.Fragment>
      <Container id={id} className="col">
        <Link href={href}>
          <Content>
            <div>
              <Icone className={`bi ${icone}`} color={iconeColor} />
            </div>

            <div>
              <Description>{description}</Description>
            </div>
          </Content>
        </Link>
      </Container>
    </React.Fragment>
  )
}

export default HomePageServiceList
