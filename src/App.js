import React from 'react'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import { polices } from './untils/police'
import { createGlobalStyle } from 'styled-components'

const GlobalStyle = createGlobalStyle`
*{
  font-family: ${polices.main};
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
`

function App() {
  return (
    <React.Fragment>
      <GlobalStyle />
      <Header />
      <Home />
      <Footer />
    </React.Fragment>
  )
}

export default App
