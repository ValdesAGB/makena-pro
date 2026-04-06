import React from 'react'
import { headerElements } from '../data'
import Download from './Download'
import styled from 'styled-components'
import { polices } from '../untils/police'

const ListMenuConainer = styled.ul`
  display: flex;
  justify-content: center;
  align-items: center;
`

const Link = styled.a`
  color: white;
  font-family: ${polices.main};
  font-weight: 400;
`

function HeaderMEnu() {
  return (
    <React.Fragment>
      <ListMenuConainer className="nav">
        {headerElements.map(({ id, title, href }) => (
          <li className="nav-item" id={id}>
            <Link href={href} className="nav-link" aria-current="page">
              {title}
            </Link>
          </li>
        ))}

        <Download
          title="Télécharger l'app"
          color="rgb(255 255 255 / var(--tw-text-opacity, 1));"
          bgColor="rgb(249 115 22 / var(--tw-bg-opacity, 1))"
          hovering="background-color: rgb(234 88 12 / var(--tw-bg-opacity, 1));"
          padding="0.75rem "
        />
      </ListMenuConainer>
    </React.Fragment>
  )
}

export default HeaderMEnu
