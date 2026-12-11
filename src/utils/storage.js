export function getCookie(nome) {
    if (typeof document === 'undefined') return null;

    const linha = document.cookie.split('; ').find((item) => item.startsWith(`${nome}=`));

    return linha ? linha.split('=')[1] : null;
}

export function setCookie(nome, valor, dias = 365) {
    if (typeof document === 'undefined') return;

    const segundos = dias * 24 * 60 * 60;
    document.cookie = `${nome}=${valor}; path=/; max-age=${segundos}`;
}


const CHAVE_FAVORITOS = 'favoritos';
const CHAVE_PERSONAGENS = 'personagensFavoritos';

function ler(storage, chave, padrao) {
    if (typeof window === 'undefined') return padrao;

    try {
        const dados = storage.getItem(chave);
        return dados ? JSON.parse(dados) : padrao;
    } catch {
        return padrao;
    }
}

export function getIdsFavoritos() {
    return ler(sessionStorage, CHAVE_FAVORITOS, []);
}

function getPersonagensSalvos() {
    return ler(localStorage, CHAVE_PERSONAGENS, {});
}

export function getPersonagensFavoritos() {
    const ids = getIdsFavoritos();
    const salvos = getPersonagensSalvos();

    return ids.map((id) => salvos[id]).filter(Boolean);
}

export function alternarFavorito (personagem) {
    const ids = getIdsFavoritos(); const salvos = getPersonagensSalvos();
    let novosIds;

    if (ids.includes(personagem.id)) {
        novosIds = ids.filter((id) => id !== personagem.id);
        delete salvos[personagem.id];
    } else {
        novosIds = [...ids, personagem.id];
        salvos[personagem.id] = personagem;
    }

    sessionStorage.setItem (CHAVE_FAVORITOS, JSON.stringify(novosIds));
    localStorage.setItem(CHAVE_PERSONAGENS, JSON.stringify(salvos));

    return novosIds;
}
