import Link from 'next/link';
import Button from '../components/ui/Button';
import SpiralAnimated from '@/components/spiralAnimated';
import styles from './../assets/styles/home.module.scss';
import CardsMenu from '@/components/ui/CardsMenu';
import PaleteIcon from '../assets/img/palete.png';
import AgilIcon from '../assets/img/ágil.png';
import IphoneIcon from '../assets/img/iphone.png';

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.menu}>
        <div className={styles.box}>
          <div className={styles.section_presentation}>
            <h1 className={styles.box_title}>Transformamos Ideias em Experiências Digitais Extraordinárias</h1>
            <p className={styles.box_description}>Somos o elo entre sua visão e a realidade digital, criando soluções que impressionam e performam. Não apenas desenvolvemos soluções, criamos experiências digitais que contam a história da sua marca e criam laços duradouros!</p>
            <Button/>
            
            {/* Seção de destaques integrada */}
            <div className={styles.highlights_section}>
              <h2 className={styles.box_title_highlights}>Nos destacamos em:</h2>
              <div className={styles.highlights}>
                <CardsMenu src={AgilIcon} text='Desenvolvimento Ágil'/>
                <CardsMenu src={PaleteIcon} text='Design Centrado no Usuário'/>
                <CardsMenu src={IphoneIcon} text='Soluções Responsivas'/>
              </div>
            </div>
          </div>

          <SpiralAnimated />
        </div>
      </div>
      
      <div className={styles.box_subtitle}>
        <p className={styles.subtitle}>Cada projeto é uma oportunidade de criar conexões significativas entre sua marca e seu público, gerando resultados tangíveis.</p>
      </div>

      <div className={styles.borderLine}></div>
    </div>
  );
}