import React from 'react'
import Styles from './Skills.module.css'
import { FaSquareJs, FaReact, FaDatabase, FaUnity,FaJava,FaWix} from 'react-icons/fa6'

function Skills() {
  return (
    <div className={Styles.skills_con}>
        <h3 className={Styles.skills_title}>My Skill Set</h3>
            <ul className={Styles.skills_list}>
                <li><FaSquareJs/></li>
                <li><FaReact/></li>
                <li><FaDatabase/></li>
                <li><FaUnity/></li>
                <li><FaJava/></li>
                <li><FaWix/></li>
            </ul>
    </div>
  )
}

export default Skills
