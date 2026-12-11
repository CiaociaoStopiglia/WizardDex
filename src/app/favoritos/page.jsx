'use client';

import { Spin } from 'antd';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import CharacterCard from '@/components/CharacterCard/CharacterCard';
import CharacterModal from '@/components/CharacterModal/CharacterModal';
import Navbar from '@/components/Navbar/Navbar';
import { alternarFavorito, getPersonagensFavoritos } from '@/utils/storage';
import styles from './favoritos.module.css';

export default function Favoritos() {
    const [favoritos, setFavoritos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [selecionado, setSelecionado] = useState(null);

    // ids vêm do sessionStorage e os dados dos cards do localStorage
    useEffect(() => {
        setFavoritos(getPersonagensFavoritos());
        setCarregando(false);
    }, []);

    function removerFavorito(personagem) {
        alternarFavorito(personagem); // atualiza sessionStorage e localStorage
        setFavoritos((atuais) => atuais.filter((item) => item.id !== personagem.id)); // atualiza a tela
        setSelecionado(null);
        toast.info(`${personagem.nome} saiu dos favoritos`);
    }

    return (
        <main className={styles.pagina}>
            <Navbar />

            <section className={styles.cabecalho}>
                <p className={styles.subtitulo}>⭐ Meus Favoritos</p>
                <h1>Favoritos</h1>
                {favoritos.length > 0 && (
                    <p className={styles.descricao}>
                        Você tem {favoritos.length} personagem(s) favorito(s).
                    </p>
                )}
            </section>

            {carregando ? (
                <div className={styles.carregando}>
                    <Spin size="large" />
                </div>
            ) : favoritos.length === 0 ? (
                <div className={styles.vazio}>
                    <span className={styles.vazioIcone}>☆</span>
                    <h2>Nenhum personagem foi favoritado ainda.</h2>
                    <p>Vá até a página de personagens e clique na estrela dos que você curtir!</p>
                    <Link href="/personagens" className={styles.botao}>
                        Ver personagens
                    </Link>
                </div>
            ) : (
                <section className={styles.grid}>
                    {favoritos.map((personagem) => (
                        <CharacterCard
                            key={personagem.id}
                            personagem={personagem}
                            favoritado
                            onFavoritar={() => removerFavorito(personagem)}
                            onAbrir={() => setSelecionado(personagem)}
                        />
                    ))}
                </section>
            )}

            {selecionado && (
                <CharacterModal
                    personagem={selecionado}
                    favoritado
                    onFavoritar={() => removerFavorito(selecionado)}
                    onClose={() => setSelecionado(null)}
                />
            )}
        </main>
    );
}
