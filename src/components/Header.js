import React from 'react'
import styled from 'styled-components'
import HeaderMenu from './HeaderMenu'

const Head = styled.header`
  background-color: rgb(30 58 138 / var(--tw-bg-opacity, 1));
  position: fixed;
  z-index: 999999999;
  width: 100%;
`

const LogoContainer = styled.a`
  text-decoration: none;
  display: flex;
  align-items: center;
  margin-right: auto;
`

const Logo = styled.img`
  filter: brightness(0) invert(1);
  width: auto;
  height: 2.5rem;
  display: block;
  vertical-align: middle;
`

function Header() {
  return (
    <React.Fragment>
      <Head className="row">
        <div className="container">
          <header className="d-flex flex-wrap justify-content-center py-4 container px-0">
            <LogoContainer href="/">
              <Logo src="https://makena.pro/logo_blanc.png" alt="logo" />
            </LogoContainer>

            <HeaderMenu />
          </header>
        </div>
      </Head>
    </React.Fragment>
  )
}

export default Header
