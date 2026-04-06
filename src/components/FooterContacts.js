import React from 'react'
import { footerContactsElements } from '../data'

function FooterContacts() {
  return (
    <React.Fragment>
      <h6>Contacts</h6>
      <div>
        <ul>
          {footerContactsElements.map(({ id, icone, initule, title, href }) => (
            <div key={id} className="row">
              <div className="col">
                <i className={icone} />
              </div>
              <div className="col">
                <li>
                  <span>{initule}</span>
                  <a href={href}>{title}</a>
                </li>
              </div>
            </div>
          ))}
        </ul>
      </div>
    </React.Fragment>
  )
}

export default FooterContacts
