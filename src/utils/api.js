import axios from 'axios';

const API_URL = 'https://hp-api.onrender.com/api/characters';
const POR_PAGINA = 20;

const ESPECIE = {
    human: 'Humano',
    'half-giant': 'Meio-gigante',
    werewolf: 'Lobisomem',
    ghost: 'Fantasma',
    'house-elf': 'Elfo doméstico',
    goblin: 'Duende',
    centaur: 'Centauro',
    giant: 'Gigante',
    owl: 'Coruja',
    cat: 'Gato',
};
const GENERO = { male: 'Masculino', female: 'Feminino' };
const CORES = {
    green: 'Verde',
    black: 'Preto',
    brown: 'Castanho',
    blue: 'Azul',
    grey: 'Cinza',
    gray: 'Cinza',
    hazel: 'Avelã',
    red: 'Ruivo',
    blonde: 'Loiro',
    blond: 'Loiro',
    white: 'Branco',
    silver: 'Prateado',
    dark: 'Escuro',
    yellow: 'Amarelo',
    pale: 'Claro',
    scarlet: 'Escarlate',
    bald: 'Careca',
    ginger: 'Ruivo',
    'pale, silvery': 'Prateado claro',
};
const ANCESTRALIDADE = {
    'half-blood': 'Mestiço',
    'pure-blood': 'Sangue-puro',
    muggleborn: 'Nascido trouxa',
    muggle: 'Trouxa',
    squib: 'Aborto',
};

function traduzir(tabela, valor) {
    return tabela[valor] ?? valor;
}

function formatarVarinha(varinha) {
    if (!varinha?.wood && !varinha?.core) return null;

    const partes = [varinha.wood, varinha.core];
    if (varinha.length) partes.push(`${varinha.length}"`);

    return partes.filter(Boolean).join(', ');
}

function normalizarPersonagem (personagem) {
    const casa = personagem.house || 'sem casa';

    return {
        id: personagem.id,
        nome: personagem.name,
        imagem: personagem.image || null,
        resumo: [
            { rotulo: 'Casa', valor: casa },
            { rotulo: 'Ator/Atriz', valor: personagem.actor },
        ],
        detalhes: [
            { rotulo: 'Casa', valor: casa },
            { rotulo: 'Espécie', valor: traduzir(ESPECIE, personagem.species) },
            { rotulo: 'Gênero', valor: traduzir(GENERO, personagem.gender) },
            { rotulo: 'Nascimento', valor: personagem.dateOfBirth },
            { rotulo: 'Cor dos olhos', valor: traduzir(CORES, personagem.eyeColour) },
            { rotulo: 'Cor do cabelo', valor: traduzir(CORES, personagem.hairColour) },
            { rotulo: 'Ancestralidade', valor: traduzir(ANCESTRALIDADE, personagem.ancestry) },
            { rotulo: 'Varinha', valor: formatarVarinha(personagem.wand) },
            { rotulo: 'Patrono', valor: personagem.patronus },
            { rotulo: 'Ator/Atriz', valor: personagem.actor },
            { rotulo: 'Situação', valor: personagem.alive ? 'Vivo ❤️' : 'Morto 🖤' },
        ],
    };
}

let cache = null;

async function buscarTodos() {
    if (!cache) {
        const { data } = await axios.get(API_URL);
        cache = data.map (normalizarPersonagem);
    }
    return cache;
}

export async function buscarPersonagens(pagina = 1) {
    const todos = await buscarTodos();
    const inicio = (pagina - 1) * POR_PAGINA;

    return {
        personagens: todos.slice (inicio, inicio + POR_PAGINA),
        totalDePaginas: Math.ceil (todos.length / POR_PAGINA),
    }
}
