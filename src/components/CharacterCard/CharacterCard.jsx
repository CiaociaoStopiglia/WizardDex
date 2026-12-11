import Image from 'next/image';
import styles from './CharacterCard.module.css';

export default function CharacterCard({ personagem, favoritado, onFavoritar, onAbrir }) {
    return (
        <article className={styles.card}>
            <button
                type="button"
                className={`${styles.botaoFavorito} ${favoritado ? styles.ativo : ''}`}
                onClick={onFavoritar}
                aria-label={favoritado ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                title={favoritado ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
            >
                {favoritado ? '⭐' : '☆'}
            </button>

            <button type="button" className={styles.abrir} onClick={onAbrir}>
                <div className={styles.imagemContainer}>
                    {personagem.imagem ? (
                        <Image
                            src={personagem.imagem}
                            alt={`Foto de ${personagem.nome}`}
                            fill
                            unoptimized
                            sizes="(max-width: 600px) 100vw, 25vw"
                            className={styles.imagem}
                        />
                    ) : (
                        <div className={styles.semImagem}>👽</div>
                    )}
                </div>

                <div className={styles.conteudo}>
                    <h2>{personagem.nome}</h2>

                    {personagem.resumo?.map((item) => (
                        <p key={item.rotulo}>
                            <strong>{item.rotulo}:</strong> {item.valor || 'Não informado'}
                        </p>
                    ))}
                </div>
            </button>
        </article>
    );
}
