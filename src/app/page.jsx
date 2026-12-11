import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import Navbar from '@/components/Navbar/Navbar';

export default function Home() {
    return (
        <main className={styles.home}>
            <Navbar />

            <section className={styles.hero}>
                <div className={styles.heroTexto}>
                    <p className={styles.subtitulo}>🧙 Bem-vindo à</p>

                    <h1>
                        Wizard<span>Dex</span>
                    </h1>

                    <p className={styles.descricao}>
                        Atravesse os portões de Hogwarts e explore o universo mágico de Harry
                        Potter: personagens, casas, feitiços e muito mais. Salve seus favoritos e
                        leve-os com você.
                    </p>

                    <div className={styles.botoes}>
                        <Link href="/personagens" className={styles.button}>
                            Explorar personagens
                        </Link>

                        <Link href="/favoritos" className={styles.buttonSecundario}>
                            Meus favoritos ⭐
                        </Link>
                    </div>

                    <ul className={styles.recursos}>
                        <li>⭐ Favoritos salvos no navegador</li>
                        <li>🌗 Tema claro e escuro</li>
                        <li>🔌 Dados de uma API pública</li>
                    </ul>
                </div>

                <div className={styles.heroVisual}>
                    <Image
                        src="/images/castelo.png"
                        alt="Castelo de Hogwarts sob a lua"
                        fill
                        priority
                        sizes="(max-width: 900px) 280px, 440px"
                        className={styles.banner}
                    />
                </div>
            </section>

            <section className={styles.sobre}>
                <div className={styles.sectionTitulo}>
                    <h2>Sobre a WizardDex</h2>
                </div>

                <p>
                    A WizardDex é uma enciclopédia digital criada para reunir informações do
                    universo de Harry Potter em um só lugar. A aplicação organiza dados sobre
                    personagens, casas, feitiços e criaturas mágicas, transformando tudo em uma
                    experiência visual simples, moderna e intuitiva.
                </p>
            </section>

            <section className={styles.objetivo}>
                <div className={styles.objetivoCard}>
                    <div className={styles.icon}>⭐</div>

                    <div>
                        <h2>Nosso Objetivo</h2>

                        <p>
                            Facilitar a exploração do universo mágico através de uma interface
                            organizada, permitindo que os usuários encontrem rapidamente seus
                            personagens favoritos, descubram informações sobre Hogwarts e suas
                            casas, salvem seus favoritos e escolham entre o tema claro e o escuro,
                            com a preferência salva para as próximas visitas.
                        </p>
                    </div>
                </div>
            </section>

            <section className={styles.tecnologias}>
                <div className={styles.sectionTitulo}>
                    <h2>Tecnologias utilizadas</h2>
                </div>

                <div className={styles.techGrid}>
                    <div className={styles.techCard}>
                        <div className={styles.techIcon}>▲</div>
                        <h3>Next.js</h3>
                        <p>Framework React utilizado para construir a aplicação e suas rotas.</p>
                    </div>

                    <div className={styles.techCard}>
                        <div className={styles.techIcon}>⚡</div>
                        <h3>Axios</h3>
                        <p>Utilizado para realizar as requisições à API de personagens.</p>
                    </div>

                    <div className={styles.techCard}>
                        <div className={styles.techIcon}>🐜</div>
                        <h3>Ant Design</h3>
                        <p>Biblioteca de componentes usada nos cards, paginação e carregamento.</p>
                    </div>

                    <div className={styles.techCard}>
                        <div className={styles.techIcon}>🔔</div>
                        <h3>React Hot Toast</h3>
                        <p>Utilizado para exibir notificações e mensagens de forma interativa.</p>
                    </div>
                </div>
            </section>

            <section className={styles.maisSobre}>
                <p>Já tem seus personagens preferidos?</p>

                <h2> Veja quem você salvou nos favoritos</h2>

                <Link href="/favoritos" className={styles.button}>
                    Ver Favoritos
                </Link>
            </section>
        </main>
    );
}
