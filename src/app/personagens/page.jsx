'use client';

import { Pagination, Spin } from 'antd';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import CharacterCard from '@/components/CharacterCard/CharacterCard';
import CharacterModal from '@/components/CharacterModal/CharacterModal';
import Navbar from '@/components/Navbar/Navbar';
import { buscarPersonagens } from '@/services/api';
import { alternarFavorito, getIdsFavoritos } from '@/utils/storage';
import styles from './personagens.module.css';

export default function Personagens() {
    const [personagens, setPersonagens] = useState([]);
    const [pagina, setPagina] = useState(1);
    const [totalDePaginas, setTotalDePaginas] = useState(0);
    const [carregando, setCarregando] = useState(true);
    const [favoritos, setFavoritos] = useState([]);
    const [selecionado, setSelecionado] = useState(null);

    async function carregarPagina(numeroDaPagina) {
        setCarregando(true);
        toast.loading('Carregando Personagens', { id: 'personagens' });

        try {
            const resultado = await buscarPersonagens(numeroDaPagina);

            setPersonagens(resultado.personagens);
            setTotalDePaginas(resultado.totalDePaginas);
            setPagina(numeroDaPagina);
            window.scrollTo({ top: 0, behavior: 'smooth' });

            toast.success('Personagens carregados!', { id: 'personagens' });
        } catch (erro) {
            console.error('Erro ao buscar personagens:', erro);
            toast.error('Erro ao carregar personagens.', { id: 'personagens' });
        } finally {
            setCarregando(false);
        }
    }

    // biome-ignore lint/correctness/useExhaustiveDependencies: carrega só na primeira vez que a página abre
    useEffect(() => {
        setFavoritos(getIdsFavoritos());
        carregarPagina(1);
    }, []);

    function favoritar(personagem) {
        const novos = alternarFavorito(personagem);
        setFavoritos(novos);

        if (novos.includes(personagem.id)) {
            toast.success(`${personagem.nome} foi para os favoritos ⭐`);
        } else {
            toast(`${personagem.nome} saiu dos favoritos`);
        }
    }

    return (
        <main className={styles.pagina}>
            <Navbar />

            <section className={styles.cabecalho}>
                <p className={styles.subtitulo}>O multiverso</p>
                <h1>Personagens</h1>
                <p className={styles.descricao}>
                    Clique em um card para ver os detalhes e na estrela para favoritar.
                </p>
            </section>

            <div className={styles.controlePagina}>
                <Pagination
                    current={pagina}
                    pageSize={1}
                    total={totalDePaginas}
                    showSizeChanger={false}
                    disabled={carregando}
                    onChange={carregarPagina}
                />
            </div>

            {carregando ? (
                <div className={styles.carregando}>
                    <Spin size="large" />
                </div>
            ) : (
                <section className={styles.grid}>
                    {personagens.map((personagem) => (
                        <CharacterCard
                            key={personagem.id}
                            personagem={personagem}
                            favoritado={favoritos.includes(personagem.id)}
                            onFavoritar={() => favoritar(personagem)}
                            onAbrir={() => setSelecionado(personagem)}
                        />
                    ))}
                </section>
            )}

            {selecionado && (
                <CharacterModal
                    personagem={selecionado}
                    favoritado={favoritos.includes(selecionado.id)}
                    onFavoritar={() => favoritar(selecionado)}
                    onClose={() => setSelecionado(null)}
                />
            )}
        </main>
    );
}
