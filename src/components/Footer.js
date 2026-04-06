import React from 'react'
import FooterQuickLink from './FooterQuickLink'
import FooterInformations from './FooterInformations'
import FooterContacts from './FooterContacts'

function Footer() {
  return (
    <React.Fragment>
      <footer>
        <div className="row">
          <div className="col"></div>
          <div className="col">
            <FooterQuickLink />
          </div>
          <div className="col">
            <FooterInformations />
          </div>
          <div className="col">
            <FooterContacts />
          </div>
        </div>
      </footer>
    </React.Fragment>
  )
}

export default Footer
