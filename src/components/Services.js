import React from 'react'
import { nosServicesHomePageElements } from '../data'
import HomePageServiceList from './HomePageServiceList'
import styled from 'styled-components'
import { polices } from '../untils/police'
import { colors } from '../untils/color'

const Section = styled.section`
  padding: 5% 0;
`

const Title = styled.h3`
  font-family: ${polices.main};
  font-size: 2.25rem;
  line-height: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  text-align: center;
`

const Underline = styled.div`
  background-color: ${colors.second};
  width: 6rem;
  height: 0.25rem;
  margin-bottom: 1rem;
  margin-left: auto;
  margin-right: auto;
`

const Undertitle = styled.h6`
  font-family: ${polices.main};
  font-size: 1.1rem;
  color: rgb(75 85 99 / var(--tw-text-opacity, 1));
  font-weight: 300;
  text-align: center;
  line-height: 1.5rem;
`
const ListContainer = styled.div`
  margin-top: 2.5em;
`

function Services() {
  return (
    <React.Fragment>
      <Section className="row">
        <Title>Nos Services</Title>
        <Underline />
        <Undertitle>
          Connectez-vous avec des garagistes professionnels et trouvez les
          pièces dont <br /> vous avez besoin
        </Undertitle>
        <div>
          <ListContainer className="row">
            {nosServicesHomePageElements.map(
              ({ id, icone, iconeColor, description, href }) => (
                <HomePageServiceList
                  id={id}
                  icone={icone}
                  iconeColor={iconeColor}
                  description={description}
                  href={href}
                />
              ),
            )}
          </ListContainer>
        </div>
      </Section>
    </React.Fragment>
  )
}

export default Services
