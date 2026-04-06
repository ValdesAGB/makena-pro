import React from 'react'
import { footerQuickLinkElements } from '../data'

function FooterQuickLink() {
  return (
    <React.Fragment>
      <h6>Liens rapides</h6>

      <div>
        <ul>
          {footerQuickLinkElements.map(({ id, title, href }) => (
            <li key={id}>
              <a href={href}>{title}</a>
            </li>
          ))}
        </ul>
      </div>
    </React.Fragment>
  )
}

export default FooterQuickLink
