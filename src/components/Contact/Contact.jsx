import React from 'react'
import styles from './Contact.module.css'
import {FaPhone, FaEnvelope} from 'react-icons/fa6'

function Contact() {
  return (
    <div className={styles.contact_wrapper}>
        <div className={styles.contact_con}>
            <div className={styles.contact_info}>
                <h3>ติดต่อได้ที่ :</h3><br/>
                <p className={styles.contact_desc}>
                    Name :
                </p><br/>
                <p className={styles.contact_address}>
                    ชื่อ-นามสกุล : 
                </p><br/><br/>
                <p><FaPhone />Tel :</p><br /><br/><br/><br/>
                <p><FaEnvelope />Email :</p>
            </div>

            <div className={styles.contact_form}>
                <form action="">
                    <div className={styles.input_group}>
                        <div><br /><br/>
                            <label htmlFor="first name">first name</label>
                            <input type="text" placeholder='eg.John'/>
                        </div>
                        <div><br /><br/>
                            <label htmlFor="first name">Last Name</label>
                            <input type="text" placeholder='eg.Doe'/>
                        </div>
                    </div><br/>
                    <input type="tel" placeholder='eg.065-1232351' /><br/><br/>
                    <label htmlFor="email address">Email Address</label>
                    <input type="email" placeholder='eg.john@gmail.com' />
                    <label htmlFor="message">Your Message</label>
                    <textarea name="" id="" cols="30" rows="10" placeholder='Type here'></textarea>
                    <button type='submit'>submit</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default Contact
