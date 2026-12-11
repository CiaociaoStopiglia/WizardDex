'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import styles from './CharacterModal.module.css';

export default function CharacterModal({ personagem, favoritado, onFavoritar, onClose }) {
    useEffect(() => {
        function aoApertarTecla(evento) {
            if (evento.key === 'Escape') onClose();
        }

        window.addEventListener('keydown', aoApertarTecla);
        return () => window.removeEventListener('keydown', aoApertarTecla);
    }, [onClose]);

    if (!personagem) return null;

    return (
        // biome-ignore lint/a11y/noStaticElementInteractions: clicar fora fecha o modal; o Esc já cobre o teclado
        // biome-ignore lint/a11y/useKeyWithClickEvents: o Esc é tratado no useEffect
        <div className={styles.overlay} onClick={onClose}>
            {/* biome-ignore lint/a11y/useKeyWithClickEvents: só impede o clique de fechar o modal */}
            <div
                className={styles.modal}
                role="dialog"
                aria-modal="true"
                aria-label={personagem.nome}
                onClick={(evento) => evento.stopPropagation()}
            >
                <button
                    type="button"
                    className={styles.fechar}
                    onClick={onClose}
                    aria-label="Fechar"
                >
                    ✕
                </button>

                <div className={styles.imagemContainer}>
                    {personagem.imagem ? (
                        <Image
                            src={personagem.imagem}
                            alt={`Foto de ${personagem.nome}`}
                            fill
                            unoptimized
                            sizes="280px"
                            className={styles.imagem}
                        />
                    ) : (
                        <div className={styles.semImagem}>👽</div>
                    )}
                </div>

                <div className={styles.conteudo}>
                    <h2>{personagem.nome}</h2>

                    {personagem.detalhes?.map((item) => (
                        <p key={item.rotulo}>
                            <strong>{item.rotulo}: </strong>
                            {item.valor || 'Não informado'}
                        </p>
                    ))}

                    {onFavoritar && (
                        <button
                            type="button"
                            className={`${styles.botaoFavorito} ${favoritado ? styles.ativo : ''}`}
                            onClick={onFavoritar}
                        >
                            {favoritado ? '⭐ Remover dos favoritos' : '☆ Adicionar aos favoritos'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
