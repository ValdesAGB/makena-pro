import React from 'react'
import { heroCarrouselBgImage } from '../data'
import styled from 'styled-components'

const CarrouselContent = styled.div`
  background-image: url(${(props) => props.bgImage});
  background-size: cover;
  background-position: center center;
  opacity: 1;
  z-index: 0;
  width: 100%;
  padding: 0;
  height: 700px;
`

function HeroCarrousel() {
  return (
    <React.Fragment>
      <div className="p-0">
        <div
          id="carouselExampleAutoplaying"
          className="carousel slide p-0"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            <CarrouselContent
              className="carousel-item active"
              data-bs-interval="2000"
              bgImage={heroCarrouselBgImage.first}
            />
            <CarrouselContent
              className="carousel-item"
              data-bs-interval="3000"
              bgImage={heroCarrouselBgImage.second}
            />
            <CarrouselContent
              className="carousel-item"
              data-bs-interval="2000"
              bgImage={heroCarrouselBgImage.third}
            />
            <CarrouselContent
              className="carousel-item"
              data-bs-interval="3000"
              bgImage={heroCarrouselBgImage.four}
            />
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleAutoplaying"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleAutoplaying"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
    </React.Fragment>
  )
}

export default HeroCarrousel
