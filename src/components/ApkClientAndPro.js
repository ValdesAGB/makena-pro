import React from 'react'
import Download from './Download'
import styled from 'styled-components'
import { polices } from '../untils/police'
import { colors } from '../untils/color'

const Section = styled.section`
  padding: 5% 0;
  background-color: rgb(249 250 251 / var(--tw-bg-opacity, 1));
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
  margin: 1rem 0 3.5em 0;
`

function ApkClientAndPro() {
  return (
    <Section>
      <Title>Application client & professionnel</Title>
      <Undertitle>
        Trouvez un pro près de chez vous ou gérez votre activité en tant que
        partenaire. Téléchargez l'app <br /> pour accéder à toutes les
        fonctionnalités.
      </Undertitle>
      <Download
        title="Voir où télécharger"
        color="rgb(255 255 255 / var(--tw-text-opacity, 1));"
        bgColor={colors.main}
      />
    </Section>
  )
}

export default ApkClientAndPro
