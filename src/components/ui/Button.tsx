import Link from 'next/link';
import styles from '../styles/button.module.scss'

export default function Button (){
    return(
        <div>
            <Link className={styles.box_button} href={'/'}>
                <p className={styles.button}>Descubra Nossos Projetos</p>
                <img width="24" height="24" src="https://img.icons8.com/material-outlined/FFFFFF/24/right.png" alt="right"/>
            </Link>
        </div>
    )
}