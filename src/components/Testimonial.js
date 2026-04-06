import React from 'react'
import Slider from 'react-slick'
import { testimonialElements } from '../data'
import TestimonialList from './TestimonialList'
import { polices } from '../untils/police'
import styled from 'styled-components'
import { colors } from '../untils/color'

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 2,
  arrows: false,
  autoplay: true, // ✅ défilement automatique
  autoplaySpeed: 3000, // ✅ vitesse en ms (3 secondes)
  pauseOnHover: true, // ✅ pause au survol
}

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

const TestimonialContentContainer = styled.div`
  margin-top: 2.5em;
`

function Testimonial() {
  return (
    <React.Fragment>
      <Section className="row">
        <Title>Ce que disent nos clients</Title>
        <Underline />
        <div>
          <TestimonialContentContainer className="container">
            <Slider {...settings}>
              {testimonialElements.map(({ id, cover, name, post }) => (
                <TestimonialList
                  id={id}
                  cover={cover}
                  name={name}
                  post={post}
                />
              ))}
            </Slider>
          </TestimonialContentContainer>
        </div>
      </Section>
    </React.Fragment>
  )
}

export default Testimonial
