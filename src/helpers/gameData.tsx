import { DEFINITIVE_CLUES } from './clues';

export interface Character {
    id: number,
    name:string,
    description?:string,
    role?:string,
    frameWidth?:number,
    frameHeight?:number
}

export interface ClueVariable {
    id: number, 
    text: string,
    suspected: number[],
    hasRelated?: boolean,
    relatedClue?: number,
    exclusivityLevel?:number
}

interface GameResultVariable {
    win : GameResultTextValue,
    lose : GameResultTextValue
}

interface GameResultTextValue {
    title: string,
    paragraph: string
}

interface GameData{
    characters:Character[],
    clues: ClueVariable[],
    tutorialText: {
        title: string,
        subtitle: string,
        text: string
    }
    gameResultText: GameResultVariable,
    clousureText: {
        title: string,
        paragraph: string
    }
}

export const GAME_DATA:GameData = {
    characters : [
        {
            id: 1,
            name: 'Rams',
            role: 'Il trasfertista',
            description:`<strong>Ruolo:</strong> Web developer<br/>
                            <strong>Orari:</strong> Imprevedibili, molte volte rimane fino a tardi. Spesso dai clienti.<br/>
                            <strong>Cibo:</strong> Alimentazione sana, accompagnata da una buona dose di caffè.<br/>
                            <strong>Hobby:</strong> Palestra, corsa e calcio.<br/>
                            <strong>Animali:</strong> Nessuno<br/>
                            <strong>Segni particolari:</strong> Co-fondatore dello studio. Sa tutto di ogni progetto e sembra immune alle basse temperature<br/>
                            <strong>Pausa mattutina:</strong> Caffè o tisana e brioche alla marmellata. La crema è bandita.<br/>
                        `,
            frameWidth:97,
            frameHeight: 199,
        },
        {
            id: 2,
            name: 'Sbobby',
            role: 'Il Metallaro Mattiniero',
            description: `<strong>Ruolo:</strong> Programmatore software<br/>
                        <strong>Orari:</strong> Il primo ad arrivare in ufficio. Alle 18, salvo imprevisti, la giornata finisce<br/>
                        <strong>Cibo:</strong> Frutta e verdura non pervenute. La pizza fatta in casa, invece, è sempre ben accetta<br/>
                        <strong>Hobby:</strong> Videogiochi, tecnologia, musica metal e cinema<br/>
                        <strong>Animali:</strong> Gatti<br/>
                        <strong>Segni particolari:</strong> Non sembra conoscere il significato della parola freddo. Generalmente tranquillo, ma c'è qualcuno che riesce a fargli perdere la pazienza: Granita.<br/>
                        <strong>Pausa mattutina:</strong> Caffè e brioche alla crema o al cioccolato.<br/>
                        `,
            frameWidth:108.8,
            frameHeight: 198,
        },
        {
            id: 3,
            name: 'Danny',
            role: 'Il Fit Influencer',
            description: `<strong>Ruolo:</strong> Creative developer<br/>
                        <strong>Orari:</strong> Nessun orario particolarmente definito. Spesso si trattiene fino a tardi.<br/>
                        <strong>Cibo:</strong> Alimentazione fit, proteine e attenzione a quello che mangia.<br/>
                        <strong>Hobby:</strong> Fitness, palestra, videogiochi, escursioni e calcio.<br/>
                        <strong>Animali:</strong> Nessuno.<br/>
                        <strong>Segni particolari:</strong> Spesso perde i suoi occhiali da vista durante la pausa caffè. Da quando è in società ha intensificato il rapporto diretto con i clienti.<br/>
                        <strong>Pausa mattutina:</strong> Caffè e brioche integrale alla marmellata.<br/>
                        `,
            frameWidth:98,
            frameHeight:197
        },
        {
            id: 4,
            name: 'Cosmic',
            role: 'Il Baby Dev',
            description: `<strong>Ruolo:</strong> Web developer<br/>
                        <strong>Orari:</strong> Generalmente fino alle 18.<br/>
                        <strong>Cibo:</strong> Nessuna preferenza particolare segnalata.<br/>
                        <strong>Hobby:</strong> Tennis, videogiochi, viaggi e calcio.<br/>
                        <strong>Animali:</strong> Un cane.<br/>
                        <strong>Segni particolari:</strong> Il più giovane dello studio. Utilizza gli occhiali da vista prevalentemente in ufficio e ogni tanto ha qualche difficoltà con i colori.<br/>
                        <strong>Pausa mattutina:</strong> Caffè o tisana e brioche al pistacchio oppure integrale alla marmellata.<br/>
                        `,
            frameWidth:99,
            frameHeight:198
        },
        {
            id: 5,
            name: 'Granita',
            role: 'La Cancellatrice Seriale',
            description: `<strong>Ruolo:</strong> Grafica<br/>
                        <strong>Orari:</strong> Esce alle 17:30. Poi palestra (dice).<br/>
                        <strong>Cibo:</strong> Ama mangiare, con un debole particolare per le polpette.<br/>
                        <strong>Hobby:</strong> Disegno, palestra e cinema.<br/>
                        <strong>Animali:</strong> Un cane e un gatto.<br/>
                        <strong>Segni particolari:</strong> Anima della festa. Rapporto discutibile con le cartelle del server, che ogni tanto scompaiono misteriosamente. Ogni tanto indossa occhiali da riposo.<br/>
                        <strong>Pausa mattutina:</strong> Caffè e brioche alla marmellata.<br/>
                        `,
            frameWidth:89.3,
            frameHeight: 196,
        },
        {
            id: 6,
            name: 'Mela',
            role: 'La Calma Argentina',
            description: `<strong>Ruolo:</strong> Grafica<br/>
                        <strong>Orari:</strong> Generalmente termina la giornata alle 17:30.<br/>
                        <strong>Cibo:</strong> Alimentazione gluten free. Adora l'asado e i biscotti al dulce de leche.<br/>
                        <strong>Hobby:</strong> Viaggi in città e camminate in montagna.<br/>
                        <strong>Animali:</strong> Un cane.<br/>
                        <strong>Segni particolari:</strong> Argentina DOC, grande fan di Maradona. Calma, tranquilla e ordinata, difficilmente si lascia trascinare dal caos.<br/>
                        <strong>Pausa mattutina:</strong> Tisana e dolce senza glutine, quando disponibile.<br/>
                        `,
            frameWidth:95,
            frameHeight:197,
        },
        {
            id: 7,
            name: 'Ale',
            role: 'Il Jordan de Noartri',
            description: `<strong>Ruolo:</strong> Grafico<br/>
                        <strong>Orari:</strong> Imprevedibili. Le sue giornate sono scandite da numerose telefonate e appuntamenti.<br/>
                        <strong>Cibo:</strong> Frutta e verdura non sono tra le sue priorità. Il caffè, invece, scorre a fiumi: circa dieci al giorno.<br/>
                        <strong>Hobby:</strong> Basket, barbecue e cinema.<br/>
                        <strong>Animali:</strong> Un cane.<br/>
                        <strong>Segni particolari:</strong> Co-fondatore dello studio. Spesso in call e i suoi Ray-Ban sono praticamente un'estensione del suo corpo..<br/>
                        <strong>Pausa mattutina:</strong> Caffè e brioche al cioccolato.<br/>
                        `,
            frameWidth:103.42,
            frameHeight:202
        },
        {
            id: 8,
            name: 'Elena',
            role: 'La Prof',
            description: `<strong>Ruolo:</strong> Social media manager<br/>
                        <strong>Orari:</strong> Variabili.<br/>
                        <strong>Cibo:</strong> Alimentazione sana. Come carne, mangia esclusivamente pollo.<br/>
                        <strong>Hobby:</strong> Trekking, viaggi, palestra e yoga il sabato mattina.<br/>
                        <strong>Animali:</strong> Un gatto.<br/>
                        <strong>Segni particolari:</strong> In presenza si fa chiamare "Prof" e pretende il lei. È in studio da tanti anni. Talvolta impegnata in call con i clienti.<br/>
                        <strong>Pausa mattutina:</strong> Tisana e brioche al cioccolato.<br/>
                        `,
            frameWidth:91.66,
            frameHeight:197
        },
        {
            id: 9,
            name: 'Cri',
            role: 'La Tesoriera',
            description: `<strong>Ruolo:</strong> Amministrazione<br/>
                        <strong>Orari:</strong> Generalmente fino alle 17.30.<br/>
                        <strong>Cibo:</strong> Alimentazione sana.<br/>
                        <strong>Hobby:</strong> Creazione di gioielli fatti a mano con perline, viaggi e cinema.<br/>
                        <strong>Animali:</strong> Un cane.<br/>
                        <strong>Segni particolari:</strong> Scrupolosa, precisa, ordinata e molto calma. È in studio da tanti anni.<br/>
                        <strong>Pausa mattutina:</strong> Caffè o tisana. Non mangia nulla.<br/>
                        `,
            frameWidth:90.7,
            frameHeight:196
        },
    ],
    //rams - 1
    //sbobby - 2
    //danny - 3
    //cosmic - 4
    //granita - 5
    //mela - 6
    //ale - 7
    //elena - 8
    //cri - 9
    clues: DEFINITIVE_CLUES,

    tutorialText: {
        title: 'Come si gioca',
        subtitle: 'In questo gioco il detective sei tu!',
        text: `<ul>
                    <li>- Raccogli i <strong>BASTONCINI DI ZUCCHERO</strong> per svelare nuovi <strong>INDIZI</strong></li>
                    <li>- Leggi l’identikit di ogni personaggio, fai attenzione ai dettagli</li>
                    <li>- Schiva le <strong>PALLINE</strong> e i <strong>PUPAZZI DI NEVE</strong>...fanno male!</li>
                    <li>- Se perdi una <strong>VITA</strong>, raccogli 3 stelline per recuperarla</li>
                    <li>- Risolvi il mistero!</li>
                </ul>`
    },

    gameResultText:{
        win: {
            title: 'Hai vinto!',
            paragraph: 'Babbo Natale è salvo e il Natale pure!'
        },
        lose: {
            title: 'Hai perso!',
            paragraph: 'Hai accusato un innocente!<br />Babbo Natale aspetta ancora… riprova!'
        }
    },

    clousureText: {
        title: 'Grazie per aver giocato!',
        paragraph: 'Speriamo che risolvere questo mistero ti abbia<br />strappato un sorriso.<br>Il team di Studio375 ti augura buone feste!'
    }
}
