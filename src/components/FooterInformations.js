import React from 'react'
import { footerInformationsElements } from '../data'

function FooterInformations() {
  return (
    <React.Fragment>
      <h6>Informations</h6>
      <div>
        <ul>
          {footerInformationsElements.map(({ id, title, href }) => (
            <li key={id}>
              <a href={href}>{title}</a>
            </li>
          ))}
        </ul>
      </div>
    </React.Fragment>
  )
}

export default FooterInformations
