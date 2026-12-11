import Link from 'next/link';
import Navbar from '@/components/Navbar/Navbar';
import styles from './not-found.module.css';


export default function NotFound () {
    return (
        <main className={styles.pagina}>
            <Navbar />

            <div className={styles.conteudo}>
                <div className={styles.portal}>
                    <span>404</span>
                </div>

                <h1>Página não encontrada</h1>
                <p>Ops! Parece que essa página se perdeu em outra dimensão.</p>

                <div className={styles.botoes}>
                    <Link href="/" className={styles.button}>
                    Voltar para o início
                    </Link>
                    <Link href="/personagens" className={styles.buttonSecundario}>
                    Explorar personagens
                    </Link>
                </div>
            </div>
        </main>
    );
}
