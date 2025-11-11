import Image, { StaticImageData } from 'next/image'
import styles from '../styles/cardsMenu.module.scss'


interface CardsProps {
  text: string;
  src: string | StaticImageData | any;
}

export default function CardsMenu ({ text, src }: CardsProps) {
    return(
        <div className={styles.container}>
            <Image src={src} alt='icone do linkedin' width={32} height={32}/>
            <p className={styles.text}>{text}</p>
        </div>
    )
}