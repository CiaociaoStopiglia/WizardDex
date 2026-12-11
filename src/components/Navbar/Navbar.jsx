'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';

function lerCookieTema() {
    const cookie = document.cookie.split('; ').find((linha) => linha.startsWith('theme='));

    return cookie ? cookie.split('=')[1] : 'dark';
}

export default function Navbar() {
    const [tema, setTema] = useState('dark');

    // Ao abrir a página, recupera o tema salvo no cookie
    useEffect(() => {
        const temaSalvo = lerCookieTema();
        setTema(temaSalvo);
        document.documentElement.setAttribute('data-theme', temaSalvo);
    }, []);

    // Troca o tema e atualiza o cookie (vale por 1 ano, em todas as rotas)
    function alterarTema(novoTema) {
        setTema(novoTema);
        document.documentElement.setAttribute('data-theme', novoTema);
        document.cookie = `theme=${novoTema}; path=/; max-age=31536000`;
    }

    return (
        <nav className={styles.navbar}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    <Image
                        src="/images/logo.png"
                        alt="WizardDex"
                        width={200}
                        height={48}
                        priority
                        className={styles.logoImagem}
                    />
                </Link>

                <div className={styles.links}>
                    <Link href="/" className={styles.link}>
                        Início
                    </Link>

                    <Link href="/personagens" className={styles.link}>
                        Personagens
                    </Link>

                    <Link href="/favoritos" className={styles.link}>
                        Favoritos
                    </Link>

                    <Link href="/sobre" className={styles.link}>
                        Sobre
                    </Link>

                    <div className={styles.tema}>
                        <button
                            type="button"
                            aria-label="Tema claro"
                            onClick={() => alterarTema('light')}
                            className={`${styles.temaBotao} ${tema === 'light' ? styles.selecionado : ''}`}>
                            ☀️
                        </button>

                        <button
                            type="button"
                            aria-label="Tema escuro"
                            onClick={() => alterarTema('dark')}
                            className={`${styles.temaBotao} ${tema === 'dark' ? styles.selecionado : ''}`}>
                            🌙
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
