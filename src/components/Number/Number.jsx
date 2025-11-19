import React, { useState } from 'react'
import styles from './Number.module.css'
import CountUp from 'react-countup'
import ScrollTrigger from 'react-scroll-trigger';

function Number() {

    
    return (
    <div className={styles.number_con}>
        <div className={styles.number_items}>
            <h3>
                <CountUp start={0} end={100} duration={5}>
                    {({ countUpRef }) => (
                        <div>
                        <span ref={countUpRef} />+
                        </div>
                    )}
                </CountUp>
            </h3>
            <p>Project Delivered</p>
        </div>
        <div className={styles.number_items}>
            <h3>  
                <CountUp start={0} end={50} duration={10}>
                    {({ countUpRef }) => (
                        <div>
                        <span ref={countUpRef} />+
                        </div>
                    )}
                </CountUp>
            </h3>
            <p>Companies Helped</p>
        </div>
        <div className={styles.number_items}>
            <h3>
                <CountUp start={0} end={10} duration={10}>
                    {({ countUpRef }) => (
                        <div>
                        <span ref={countUpRef} />+
                        </div>
                    )}
                </CountUp>
            </h3>
            <p>Years of experience</p>
        </div>
        <div className={styles.number_items}>
            <h3>
                <CountUp start={0} end={200} duration={5}>
                    {({ countUpRef }) => (
                        <div>
                        <span ref={countUpRef} />+
                        </div>
                    )}
                </CountUp>

            </h3>
            <p>Happy Clients</p>

        </div>
    </div>
    )
}
export default Number
