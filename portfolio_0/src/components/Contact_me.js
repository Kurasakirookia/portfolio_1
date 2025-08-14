import React from 'react'
import "../css/contact_me.css"
import { Link } from "react-router-dom";
import icon1 from "../assests/company_arthouse.png"

const contact_me = () => {
  return (
    <div className='contact_container'>

        <div className="contact_info_container">
            <h1 id='contact_text'>CONTACT ME</h1>
            <div className="contact_options">
              <Link className="contact contact1"><img className='contact_icon' alt="email" src={icon1} /></Link>
              <Link className="contact contact2"><img className='contact_icon' alt="linkendin" src={icon1} /></Link>
              <Link className="contact contact3"><img className='contact_icon' alt="insta" src={icon1} /></Link>
              
            </div>


        </div>
      
    </div>
  )
}

export default contact_me
