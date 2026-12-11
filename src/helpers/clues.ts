
import { GAME_DATA } from "./gameData";
import type { ClueVariable } from "./gameData";


// suspected = personaggi compatibili con l'indizio
// exclusivityLevel = numero di personaggi esclusi


const CHARACTERS = [
    { id: 1, name: 'Rams' },
    { id: 2, name: 'Sbobby' },
    { id: 3, name: 'Danny' },
    { id: 4, name: 'Cosmic' },
    { id: 5, name: 'Granita' },
    { id: 6, name: 'Mela' },
    { id: 7, name: 'Ale' },
    { id: 8, name: 'Elena' },
    { id: 9, name: 'Cri' },
];

const CLUE_DATABASE: ClueVariable[] = [
    // ==========================================
    // 1. ORARI
    // ==========================================
    {
        id: 1,
        text: 'Stando alle ricostruzioni il rapimento è avvenuto intorno alle 17.45.',
        suspected: [1, 2, 3, 4, 7, 8],
    },
    {
        id: 2,
        text: 'Il sospettato non sembra sempre rispettare gli orari d’ufficio.',
        suspected: [1, 3, 7, 8],
    },
    {
        id: 3,
        text: 'Le telecamere confermano che, alle 17:45, nessuno dei dipendenti ancora presenti in ufficio si è allontanato dalla propria postazione. Il rapitore potrebbe quindi aver già lasciato lo studio.',
        suspected: [5, 6, 9],
    },

    // ==========================================
    // 2. RUOLO
    // ==========================================
    {
        id: 4,
        text: 'È stato rinvenuto un biglietto di riscatto con una grafica curatissima.',
        suspected: [5, 6, 7],
    },
    {
        id: 5,
        text: 'È stato rinvenuto un biglietto di riscatto con una grafica non proprio curatissima.',
        suspected: [1, 2, 3, 4, 8, 9],
    },
    {
        id: 6,
        text: 'Il rapitore sembra aver perso un post-it con su scritto “Call alle 10.30 domani”.',
        suspected: [1, 3, 7, 8],
    },
    {
        id: 7,
        text: 'È stato rinvenuto un biglietto con un vecchio promemoria che dice “01/12/26  - Pubblicazione sito”.',
        suspected: [1, 3, 4],
    },
    {
        id: 8,
        text: 'Tra le cose perse, è stato ritrovato anche un foglio con voci di bilancio e fatture da emettere.',
        suspected: [1, 3, 7, 9],
    },

    // ==========================================
    // 3. ASPETTO
    // ==========================================
    {
        id: 9,
        text: 'Nonostante il freddo invernale, un testimone dichiara di aver notato qualcuno passeggiare con aria sospetta in maniche corte.',
        suspected: [1, 2], // solo 2 indiziati: da valutare se tenerlo
    },
    {
        id: 10,
        text: 'Un testimone sostiene che il probabile rapitore gli sia passato davanti, e dichiara di aver notato un outfit sufficientemente pesante per il freddo.',
        suspected: [3, 4, 5, 6, 7, 8, 9],
    },
    {
        id: 11,
        text: 'Un passante dichiara di aver visto qualcuno con il cappuccio della felpa alzato, camminare a passo svelto.',
        suspected: [3, 4, 7],
    },
    {
        id: 12,
        text: 'Un testimone dichiara di aver visto qualcuno con corporatura maschile aggirarsi nei pressi dell’ufficio poco prima dell’orario del rapimento.',
        suspected: [1, 2, 3, 4, 7],
    },
    {
        id: 13,
        text: 'Un testimone dichiara di aver visto qualcuno con abiti femminili aggirarsi nei pressi dell’ufficio poco prima dell’orario del rapimento.',
        suspected: [5, 6, 8, 9],
    },
    {
        id: 14,
        text: 'Vedendo gli indiziati, il testimone principale è convinto che il rapitore non indossava felpa o maglietta nera.',
        suspected: [1, 4, 5, 6, 7, 8, 9],
    },
    {
        id: 15,
        text: 'Un testimone è sicuro che il rapitore non indossasse indumenti con il cappuccio.',
        suspected: [1, 2, 5, 6, 8, 9],
    },
    {
        id: 16,
        text: 'Sul luogo del rapimento è stato rinvenuto un cuscinetto appartenente a degli occhiali.',
        suspected: [3, 4, 5, 9],
    },
    {
        id: 17,
        text: 'La scientifica ha rilevato un\'impronta compatibile con una calzatura di modello femminile.',
        suspected: [5, 6, 8, 9],
    },
    {
        id: 18,
        text: 'La scientifica ha rilevato un\'impronta compatibile con una calzatura di modello maschile.',
        suspected: [1, 2, 3, 4, 7],
    },
    {
        id: 19,
        text: 'Sul guanto perso da Babbo Natale durante il rapimento, è stato rinvenuto un capello corto.',
        suspected: [2, 3, 4, 7],
    },
    {
        id: 20,
        text: 'La scientifica ha rilevato un pelo di barba sul luogo del misfatto.',
        suspected: [1, 2, 7],
    },
    {
        id: 21,
        text: 'Un testimone ha notato un capo blu o azzurro.',
        suspected: [2, 6, 8, 9],
    },

    // ==========================================
    // 4. ANIMALI
    // ==========================================
    {
        id: 22,
        text: 'La scientifica ha rinvenuto un pelo animale nei pressi della slitta di Babbo Natale. Le analisi sono ancora in corso per identificarne la provenienza.',
        suspected: [2, 4, 5, 6, 7, 8, 9],
    },
    {
        id: 23,
        text: 'Il pelo rinvenuto nei pressi della slitta si tratta di un pelo di gatto.',
        suspected: [2, 5, 8],
    },
    {
        id: 24,
        text: 'Il pelo rinvenuto nei pressi della slitta si tratta di un pelo di cane.',
        suspected: [4, 5, 6, 7, 9],
    },

    // ==========================================
    // 5. PAUSA MATTUTINA
    // ==========================================
    {
        id: 25,
        text: 'Nei pressi della slitta di Babbo Natale, sono state rinvenute alcune briciole di brioche.',
        suspected: [1, 2, 3, 4, 5, 7, 8],
    },
    {
        id: 26,
        text: 'Il guanto perso da Babbo Natale sembra contenere delle tracce di marmellata.',
        suspected: [1, 3, 4, 5],
    },
    {
        id: 27,
        text: 'Il guanto perso da Babbo Natale sembra contenere delle tracce di cioccolato.',
        suspected: [2, 7, 8],
    },
    {
        id: 28,
        text: 'Un testimone sostiene di aver notato una macchia di caffè nei vestiti del sospettato.',
        suspected: [1, 2, 3, 4, 5, 7, 9],
    },
    {
        id: 29,
        text: 'Un testimone sostiene di aver notato una macchia di the o tisana nei vestiti del sospettato.',
        suspected: [1, 4, 6, 8, 9],
    },

    // ==========================================
    // 6. HOBBY
    // ==========================================
    {
        id: 30,
        text: 'Un testimone dichiara di aver visto il principale sospettato andare verso la sua auto con una borsa da palestra.',
        suspected: [1, 3, 5, 8],
    },
    {
        id: 31,
        text: 'Un testimone dichiara di aver notato qualcuno che portava in mano delle scarpe di ricambio. Forse dopo sarebbe andato a fare sport.',
        suspected: [1, 3, 4, 5, 7, 8],
    },
    {
        id: 32,
        text: 'Probabilmente il rapitore ha perso un joystick nei pressi della slitta di Babbo Natale.',
        suspected: [2, 3, 4],
    },
    {
        id: 33,
        text: 'Sul luogo del misfatto è stato ritrovato un vecchio biglietto d’invito con su scritto “Domani finale Argentina-Spagna. Propongo partita e grigliata insieme”.',
        suspected: [1, 3, 4, 6, 7],
    },
    {
        id: 34,
        text: 'Il rapitore sembra aver perso il biglietto con l’appuntamento all’agenzia di viaggi per organizzare l’estate 2027.',
        suspected: [4, 6, 8, 9],
    },
    {
        id: 35,
        text: 'Un residente dichiara di aver sentito il rapitore parlare della sua prossima escursione in montagna.',
        suspected: [3, 6, 8],
    },
    {
        id: 36,
        text: 'Durante la ricostruzione dei fatti, un testimone ha descritto il sospettato come una persona particolarmente calma e difficilmente incline a perdere la pazienza.',
        suspected: [2, 6, 9],
    },
    {
        id: 37,
        text: 'Il rapitore aveva un appunto su un progetto risalente ad uno dei primi progetti dello studio.',
        suspected: [1, 7, 8, 9],
    },
    {
        id: 38,
        text: 'Poco distante dal luogo del misfatto, è stato ritrovato un biglietto del cinema risalente a qualche giorno fa.',
        suspected: [2, 5, 7, 9],
    },

    // ==========================================
    // 7. CIBO
    // ==========================================
    {
        id: 39,
        text: 'Nei pressi della slitta di Babbo Natale è stato rinvenuto un biglietto che ricordava un appuntamento dal proprio nutrizionista.',
        suspected: [1, 3, 8, 9],
    },
    {
        id: 40,
        text: 'Sembra che al rapitore si sia sfilato dalla tasca uno scontrino del fruttivendolo.',
        suspected: [1, 3, 4, 5, 6, 8, 9],
    },
];

// Aggiunta automatica del livello di esclusività
export const DEFINITIVE_CLUES = CLUE_DATABASE.map(clue => ({
    ...clue,
    exclusivityLevel: CHARACTERS.length - clue.suspected.length,
}));
