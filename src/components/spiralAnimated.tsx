import Image from 'next/image';
import styles from './styles/spiralAnimated.module.scss';
import RelampagoIcon from '../assets/img/relâmpago.png';

export default function SpiralAnimated (){
    return(
        <div className={styles.container}>
            <div className={styles.layer_one}>
                <div className={styles.layer_two}>
                    <div className={styles.layer_three}>
                        <div className={styles.layer_four}>
                            <div className={styles.layer_last}>
                                <Image src={RelampagoIcon} alt='icone do linkedin' width={36} height={36}/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}