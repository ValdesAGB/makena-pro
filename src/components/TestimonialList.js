import React from 'react'
import styled from 'styled-components'
import { polices } from '../untils/police'
import { colors } from '../untils/color'

const Container = styled.div`
  padding: 1em 1.5em;
  cursor: grab;
  cursor: -moz-grab;
  cursor: -webkit-grab;
  text-align: center;

  &:active {
    cursor: grabbing;
    cursor: -moz-grabbing;
    cursor: -webkit-grabbing;
  }

  &::before {
    display: block;
    opacity: 1;
    line-height: 1;
    margin-bottom: 20px;
  }
`

const CoverContainer = styled.div`
  display: flex;
  justify-content: center;
  text-align: center;
`

const Cover = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  object-position: center top;
  display: inline;
`

const Paragraphe = styled.p`
  font-family: ${polices.main};
  font-weight: 300;
  font-size: 0.9rem;
  text-align: center;
  margin: 1em 0 0.5em 0;
`

const InfoContainer = styled.div`
  text-align: center;

  .name {
    color: ${colors.second};
    font-family: ${polices.main};
    font-weight: 400;
    font-size: 0.9rem;
    font-style: italic;
  }

  .post {
    display: block;
    font-family: ${polices.main};
    font-size: 0.9rem;
    font-weight: 500;
    color: ${colors.main};
  }
`

function TestimonialList({ id, cover, name, post }) {
  return (
    <React.Fragment>
      <Container id={id}>
        <CoverContainer>
          <Cover src={cover} alt={`${name} - cover`} />
        </CoverContainer>
        <Paragraphe>
          Hendrerit ultricies magna. Vivamus viverra, nulla ut fermentum
          blandit, nibh turpis sagittis mi, a venenatis lorem magna at felis. In
          hac habitasse platea dictumst. Phasellus aliquet convallis
          sollicitudin. Morbi ornare sodales lorem non malesuada.
        </Paragraphe>
        <InfoContainer>
          <span className="name">{name}</span>
          <span className="post">{post}</span>
        </InfoContainer>
      </Container>
    </React.Fragment>
  )
}

export default TestimonialList
