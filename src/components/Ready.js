import React from 'react'
import Download from './Download'
import { colors } from '../untils/color'
import styled from 'styled-components'
import { polices } from '../untils/police'

const Section = styled.section`
  padding: 5% 0;
  background-color: ${colors.main};
`
const Content = styled.div`
  text-align: center;
  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));
  padding: 2rem;
  border-radius: 1rem;
`

const Title = styled.h3`
  font-family: ${polices.main};
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 700;
  text-align: center;
`

const Undertitle = styled.h6`
  font-family: ${polices.main};
  font-size: 0.9rem;
  color: rgb(75 85 99 / var(--tw-text-opacity, 1));
  font-weight: 300;
  text-align: center;
  line-height: 1.3rem;
  margin: 1rem 0 2.5em 0;
`

function Ready() {
  return (
    <React.Fragment>
      <Section className="row">
        <div>
          <Content className="container">
            <Title>Prêt à utiliser Makena ?</Title>
            <Undertitle>
              Téléchargez l'application pour trouver un pro ou gérer votre
              activité.
            </Undertitle>
            <Download
              icone="bi bi-box-arrow-down"
              title="Télécharger l'app"
              color="rgb(255 255 255 / var(--tw-text-opacity, 1));"
              bgColor={colors.second}
              hovering="transform: scale(1.1);"
            />
          </Content>
        </div>
      </Section>
    </React.Fragment>
  )
}

export default Ready
