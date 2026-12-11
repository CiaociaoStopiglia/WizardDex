import Navbar from '@/components/Navbar/Navbar';
import styles from './sobre.module.css';

const professores = ['Thiago', 'Marcelo']
const integrantes = ['João Stopiglia'];

function iniciais(nome) {
    return nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0].toUpperCase())
    .join('');
}

function Pessoa({ nome }) {
    return (
        <li className={styles.pessoa}>
            <span className={styles.avatar}>{iniciais(nome)}</span>
            <p>{nome}</p>
        </li>
    );
}

export default function Sobre() {
    return (
        <main className={styles.pagina}>
            <Navbar />

            <div className={styles.card}>
                <div className={styles.header}>
                    <span className={styles.label}>SOBRE O PROJETO</span>
                    <h1>Informações do projeto</h1>
                    <p>
                        Trabalho de Front-End II: uma enciclopédia de personagens com
                        favoritos salvos no navegador e tema claro/escuro guardado em cookie.
                    </p>
                </div>

                <div className={styles.info}>
                    <div className={styles.item}>
                        <span>Turma</span>
                        <p>2TDS1</p>
                    </div>

                    <div className={styles.item}>
                        <span>Curso</span>
                        <p>Desenvolvimento de Sistemas</p>
                    </div>

                    <div className={styles.item}>
                        <span>Disciplina</span>
                        <p>Front-End II</p>
                    </div>

                    <div className={styles.item}>
                        <span>Professores</span>
                        <ul className={styles.lista}>
                            {professores.map((professor) => (
                                <Pessoa key={professor} nome={professor} />
                            ))}
                        </ul>
                    </div>

                    <div className={`${styles.item} ${styles.itemLargo}`}>
                        <span>Integrantes</span>
                        <ul className={styles.lista}>
                            {integrantes.map((nome) => (
                                <Pessoa key={nome} nome={nome} />
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </main>
    );
}
