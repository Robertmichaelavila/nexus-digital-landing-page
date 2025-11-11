import styles from './styles/footer.module.scss';

export default function Footer (){
    return(
         <div className={styles.container}>
            <p className={styles.text}>© 2024 Nexus Digital. Todos os direitos reservados.</p>
        </div>
    )
}