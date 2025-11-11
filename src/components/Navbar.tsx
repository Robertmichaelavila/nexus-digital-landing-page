import styles from './styles/navbar.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import LinkedinIcon from '../assets/img/linkedin.png';
import FacebookIcon from '../assets/img/facebook.png';
import InstagramIcon from '../assets/img/instagram.png';

export default function Navbar (){
    return(
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.logo}>Nexus Digital</h1>
                <div>
                    <ul className={styles.icons}>
                        <li>
                            <Image src={LinkedinIcon} alt='icone do linkedin' width={36} height={36}/>
                        </li>
                        <li>
                            <Image src={FacebookIcon} alt='icone do linkedin' width={36} height={36}/>
                        </li>
                        <li>
                            <Image src={InstagramIcon} alt='icone do linkedin' width={36} height={36}/>
                        </li>
                    </ul>
                </div>
            </div>
            <nav className={styles.nav}>
                <ul className={styles.nav_links}>
                    <li>
                        <Link className={styles.nav_link} href={'/'}>Home</Link>
                    </li>
                    <li>
                        <Link className={styles.nav_link} href={'/'}>Projetos</Link>
                    </li>
                    <li>
                        <Link className={styles.nav_link} href={'/'}>Serviços</Link>
                    </li>
                    <li>
                        <Link className={styles.nav_link} href={'/'}>Sobre</Link>
                    </li>
                    <li>
                        <Link className={styles.nav_link} href={'/'}>Fale Conosco</Link>
                    </li>
                </ul>

                <div className={styles.box}>
                    <ul className={styles.box_buttons}>
                        <li>
                            <Link className={styles.nav_link_button} href={'/login'}>Entrar</Link>
                        </li>
                        <li>
                            <Link className={styles.nav_link_button_singup} href={'/login'}>Registrar-se</Link>
                        </li>
                    </ul>
                </div>
            </nav>
        </div>
    )
}