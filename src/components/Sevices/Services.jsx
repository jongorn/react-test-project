import React from 'react'
import styles from './Services.module.css'
import {FaCode, FaPaintbrush, FaDesktop} from 'react-icons/fa6'

function Services() {
  return (
    <div className={styles.services_con}>
        <h3 className={styles.services_title}>My services</h3>
        <div className={styles.services_list}>
            <div className={styles.services_items}>
                <FaCode/>
                <h4>Web Development</h4>
                <p>
                    "รับออกแบบเว็บไซด์"
                </p>
            </div>
            <div className={styles.services_items}>
                <FaPaintbrush/>
                <h4>Graphic Designer</h4>
                <p>
                    "รับออกแบบโลโก้"
                </p>
            </div>
            <div className={styles.services_items}>
                <FaDesktop/>
                <h4>IT Support</h4>
                <p>
                    "รับดูแลระบบ และดึงข้อมูลจากฐานข้อมูล"
                </p>
            </div>

        </div>
      
    </div>
  )
}

export default Services
