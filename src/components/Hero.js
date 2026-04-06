import React from 'react'
import Download from './Download'
import styled from 'styled-components'
import { polices } from '../untils/police'
import HeroCarrousel from './HeroCarrousel'

export const Section = styled.section`
  position: relative;
`

export const TextContainer = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  left: 0;
  background-color: #0e0c0c57;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const TextContent = styled.div`
  width: 85%;
`

const Title = styled.h3`
  font-family: ${polices.main};
  font-size: 3rem;
  line-height: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  text-align: center;
  color: white;
`

const Undertitle = styled.h6`
  font-family: ${polices.main};
  font-size: 1.1rem;
  color: #fff3f3;
  font-weight: 300;
  text-align: center;
  line-height: 1.5rem;
  margin: 5% 0;
`

function Hero() {
  return (
    <React.Fragment>
      <Section className="row">
        <HeroCarrousel />
        <TextContainer>
          <TextContent>
            <Title>Dépannage & Services automobiles</Title>
            <Undertitle>
              Makena met en relation les clients et les professionnels de
              l'automobile.
              <br />
              Recherche à proximité, contact direct : tout dans l'application.
            </Undertitle>
            <Download
              icone="bi bi-box-arrow-down"
              title="Télécharger l'application"
              color="rgb(255 255 255 / var(--tw-text-opacity, 1));"
              bgColor="rgb(249 115 22 / var(--tw-bg-opacity, 1))"
              hovering="background-color: rgb(234 88 12 / var(--tw-bg-opacity, 1));"
            />
          </TextContent>
        </TextContainer>
      </Section>
    </React.Fragment>
  )
}

export default Hero

//background-image: url(&quot;https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80&quot;); background-size: cover; background-position: center center; opacity: 0; z-index: 0;
