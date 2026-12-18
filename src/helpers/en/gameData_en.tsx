import { DEFINITIVE_CLUES } from './clues_en';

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

export interface UiTexts {
    site: {
        pageTitle: string,
        pageDescription: string,
        rotateTitle: string,
        rotateText: string,
        backgroundAlt: string,
    },
    buttons: {
        start: string,
        skipIntro: string,
        beginTutorial: string,
        next: string,
        restart: string,
        retry: string,
        close: string,
        closePopup: string,
        continueSearch: string,
        goToSuspects: string,
        goToChoice: string,
        clueBoard: string,
        solvedMystery: string,
        startGame: string,
        understood: string,
        yes: string,
        no: string,
        confirm: string,
        visitSite: string,
        attachToBoard: string,
        returnToBoard: string,
    },
    fullscreen: {
        enter: string,
        exit: string,
        exitHint: string,
        unavailable: string,
    },
    labels: {
        openMenu: string,
        menuDialog: string,
        menuTitle: string,
        gameOverDialog: string,
        gameOverTitle: string,
        backToBoard: string,
        clue: (index: number) => string,
        clueExpanded: (text: string) => string,
        lives: (count: number) => string,
        recoverableLives: (count: number) => string,
        mugshot: (name: string) => string,
        logo: string,
        byline: string,
        notebook: string,
        pin: string,
        keysGuide: string,
    },
    loading: {
        title: string,
        ready: string,
        askAudioLine1: string,
        askAudioLine2: string,
    },
    countdown: {
        resumeIn: string,
    },
    keysTutorial: {
        touchGuide: string[],
    },
    choosePlayer: {
        loadError: string,
        loadingPortraits: string,
        pickCharacter: string,
        pickDifficulty: string,
        difficultyLabels: { easy: string, medium: string, hard: string },
    },
    chooseGuilty: {
        title: string,
        concluded: string,
        footage: string,
    },
    suspected: {
        title: string,
        hint: string,
        statusPending: string,
        statusNeutral: string,
        statusExcluded: string,
        statusSuspect: string,
        noNotes: string,
    },
    guiltyPopup: {
        askSure: string,
        allCluesFound: string,
    },
    menu: {
        music: string,
        effects: string,
        on: string,
        off: string,
    },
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
    },
    ui: UiTexts,
}

export const GAME_DATA:GameData = {
    characters : [
        {
            id: 1,
            name: 'Rams',
            role: 'The Road Warrior',
            description:`<strong>Role:</strong> Web developer<br/>
                            <strong>Hours:</strong> Unpredictable, often stays late. Frequently out at clients’.<br/>
                            <strong>Food:</strong> Healthy diet, washed down with a generous dose of coffee.<br/>
                            <strong>Hobbies:</strong> Gym, running and football.<br/>
                            <strong>Pets:</strong> None<br/>
                            <strong>Distinguishing features:</strong> Studio co-founder. Knows everything about every project and seems immune to low temperatures<br/>
                            <strong>Morning break:</strong> Coffee or herbal tea and a jam croissant. Custard is banned.<br/>
                        `,
            frameWidth:97,
            frameHeight: 199,
        },
        {
            id: 2,
            name: 'Sbobby',
            role: 'The Early-Bird Metalhead',
            description: `<strong>Role:</strong> Software developer<br/>
                        <strong>Hours:</strong> First one into the office. At 6 pm, barring surprises, the day is done<br/>
                        <strong>Food:</strong> Fruit and veg: missing in action. Homemade pizza, on the other hand, is always welcome<br/>
                        <strong>Hobbies:</strong> Video games, tech, metal music and cinema<br/>
                        <strong>Pets:</strong> Cats<br/>
                        <strong>Distinguishing features:</strong> Doesn't seem to know the meaning of the word cold. Generally laid-back, but there's one person who can make him lose his temper: Granita.<br/>
                        <strong>Morning break:</strong> Coffee and a custard or chocolate croissant.<br/>
                        `,
            frameWidth:108.8,
            frameHeight: 198,
        },
        {
            id: 3,
            name: 'Danny',
            role: 'The Fit Influencer',
            description: `<strong>Role:</strong> Creative developer<br/>
                        <strong>Hours:</strong> No particularly set hours. Often stays late.<br/>
                        <strong>Food:</strong> Fit diet, plenty of protein and careful about what he eats.<br/>
                        <strong>Hobbies:</strong> Fitness, gym, video games, hiking and football.<br/>
                        <strong>Pets:</strong> None.<br/>
                        <strong>Distinguishing features:</strong> Often loses his glasses during the coffee break. Since becoming a partner, he's stepped up his direct contact with clients.<br/>
                        <strong>Morning break:</strong> Coffee and a wholemeal jam croissant.<br/>
                        `,
            frameWidth:98,
            frameHeight:197
        },
        {
            id: 4,
            name: 'Cosmic',
            role: 'The Baby Dev',
            description: `<strong>Role:</strong> Web developer<br/>
                        <strong>Hours:</strong> Usually until 6 pm.<br/>
                        <strong>Food:</strong> No particular preferences reported.<br/>
                        <strong>Hobbies:</strong> Tennis, video games, travel and football.<br/>
                        <strong>Pets:</strong> A dog.<br/>
                        <strong>Distinguishing features:</strong> The youngest in the studio. Wears his glasses mostly at the office and sometimes struggles a bit with colours.<br/>
                        <strong>Morning break:</strong> Coffee or herbal tea and a pistachio croissant or a wholemeal jam one.<br/>
                        `,
            frameWidth:99,
            frameHeight:198
        },
        {
            id: 5,
            name: 'Granita',
            role: 'The Serial Deleter',
            description: `<strong>Role:</strong> Graphic designer<br/>
                        <strong>Hours:</strong> Leaves at 5:30 pm. Then the gym (or so she says).<br/>
                        <strong>Food:</strong> Loves her food, with a real soft spot for meatballs.<br/>
                        <strong>Hobbies:</strong> Drawing, gym and cinema.<br/>
                        <strong>Pets:</strong> A dog and a cat.<br/>
                        <strong>Distinguishing features:</strong> Life of the party. Questionable relationship with the server folders, which every now and then mysteriously vanish. Sometimes wears reading glasses.<br/>
                        <strong>Morning break:</strong> Coffee and a jam croissant.<br/>
                        `,
            frameWidth:89.3,
            frameHeight: 196,
        },
        {
            id: 6,
            name: 'Mela',
            role: 'The Calm Argentine',
            description: `<strong>Role:</strong> Graphic designer<br/>
                        <strong>Hours:</strong> Usually wraps up the day at 5:30 pm.<br/>
                        <strong>Food:</strong> Gluten-free diet. Loves asado and dulce de leche biscuits.<br/>
                        <strong>Hobbies:</strong> City breaks and mountain walks.<br/>
                        <strong>Pets:</strong> A dog.<br/>
                        <strong>Distinguishing features:</strong> Argentine through and through, huge Maradona fan. Calm, composed and tidy, she rarely gets swept up in the chaos.<br/>
                        <strong>Morning break:</strong> Herbal tea and a gluten-free treat, when available.<br/>
                        `,
            frameWidth:95,
            frameHeight:197,
        },
        {
            id: 7,
            name: 'Ale',
            role: 'Our Very Own Jordan',
            description: `<strong>Role:</strong> Graphic designer<br/>
                        <strong>Hours:</strong> Unpredictable. His days are packed with endless phone calls and meetings.<br/>
                        <strong>Food:</strong> Fruit and veg aren't exactly his priority. Coffee, on the other hand, flows freely: about ten a day.<br/>
                        <strong>Hobbies:</strong> Basketball, barbecues and cinema.<br/>
                        <strong>Pets:</strong> A dog.<br/>
                        <strong>Distinguishing features:</strong> Studio co-founder. Often on calls, and his Ray-Bans are practically an extension of his body..<br/>
                        <strong>Morning break:</strong> Coffee and a chocolate croissant.<br/>
                        `,
            frameWidth:103.42,
            frameHeight:202
        },
        {
            id: 8,
            name: 'Elena',
            role: 'The Prof',
            description: `<strong>Role:</strong> Social media manager<br/>
                        <strong>Hours:</strong> Variable.<br/>
                        <strong>Food:</strong> Healthy diet. When it comes to meat, she only eats chicken.<br/>
                        <strong>Hobbies:</strong> Trekking, travel, gym and yoga on Saturday mornings.<br/>
                        <strong>Pets:</strong> A cat.<br/>
                        <strong>Distinguishing features:</strong> In person she goes by "Prof" and insists on being addressed formally. Has been at the studio for many years. Sometimes busy on calls with clients.<br/>
                        <strong>Morning break:</strong> Herbal tea and a chocolate croissant.<br/>
                        `,
            frameWidth:91.66,
            frameHeight:197
        },
        {
            id: 9,
            name: 'Cri',
            role: 'The Treasurer',
            description: `<strong>Role:</strong> Administration<br/>
                        <strong>Hours:</strong> Usually until 5:30 pm.<br/>
                        <strong>Food:</strong> Healthy diet.<br/>
                        <strong>Hobbies:</strong> Making handmade beaded jewellery, travel and cinema.<br/>
                        <strong>Pets:</strong> A dog.<br/>
                        <strong>Distinguishing features:</strong> Meticulous, precise, organised and very calm. Has been at the studio for many years.<br/>
                        <strong>Morning break:</strong> Coffee or herbal tea. Doesn't eat anything.<br/>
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
        title: 'How to play',
        subtitle: 'In this game, you’re the detective!',
        text: `<ul>
                    <li>- Collect the <strong>CANDY CANES</strong> to unlock new <strong>CLUES</strong></li>
                    <li>- Read each character’s profile and pay attention to the details</li>
                    <li>- Dodge the <strong>BAUBLES</strong> and <strong>SNOWMEN</strong>...they hurt!</li>
                    <li>- If you lose a <strong>LIFE</strong>, collect 3 stars to get it back</li>
                    <li>- Solve the mystery!</li>
                </ul>`
    },

    gameResultText:{
        win: {
            title: 'You won!',
            paragraph: 'Santa is safe, and so is Christmas!'
        },
        lose: {
            title: 'You lost!',
            paragraph: 'You accused an innocent person!<br />Santa is still waiting… try again!'
        }
    },

    clousureText: {
        title: 'Thanks for playing!',
        paragraph: 'We hope solving this mystery brought<br />a smile to your face.<br>The Studio375 team wishes you happy holidays!'
    },

    ui: {
        site: {
            pageTitle: 'Xmas 2026',
            pageDescription: 'Choose your character, collect the clues and find out who did it.',
            rotateTitle: 'Rotate your device',
            rotateText: 'To play, hold it in landscape.',
            backgroundAlt: 'Background',
        },
        buttons: {
            start: 'Play',
            skipIntro: 'Skip',
            beginTutorial: 'Start',
            next: 'Next',
            restart: 'Restart',
            retry: 'Try again',
            close: 'Close',
            closePopup: 'x',
            continueSearch: 'Keep searching',
            goToSuspects: 'Go to suspects',
            goToChoice: 'Make your choice',
            clueBoard: 'Clue board',
            solvedMystery: 'I know who did it!',
            startGame: 'Start Game',
            understood: 'Got it',
            yes: 'Yes',
            no: 'No',
            confirm: 'Confirm',
            visitSite: 'Visit our website',
            attachToBoard: 'Pin to the board',
            returnToBoard: 'Back to the board',
        },
        fullscreen: {
            enter: 'Fullscreen',
            exit: 'Exit fullscreen',
            exitHint: 'To exit fullscreen, use your browser controls.',
            unavailable: 'Fullscreen not available. Try opening the link in your phone browser.',
        },
        labels: {
            openMenu: 'Open menu',
            menuDialog: 'Game menu',
            menuTitle: 'Menu',
            gameOverDialog: 'Game ended',
            gameOverTitle: 'Game Over',
            backToBoard: 'Back to the board',
            clue: (index: number) => `Clue ${index}`,
            clueExpanded: (text: string) => `${text} — Back to the board`,
            lives: (count: number) => `Lives: ${count}`,
            recoverableLives: (count: number) => `Recoverable lives: ${count}`,
            mugshot: (name: string) => `Mugshot of ${name}`,
            logo: 'Logo',
            byline: 'by Studio375',
            notebook: 'Notebook',
            pin: 'pin',
            keysGuide: 'Keys Tutorial',
        },
        loading: {
            title: 'Loading',
            ready: 'All set!',
            askAudioLine1: 'Do you want to load the experience',
            askAudioLine2: 'with audio? (recommended)',
        },
        countdown: {
            resumeIn: 'Game resumes in',
        },
        keysTutorial: {
            touchGuide: [
                'Move the joystick left or right.',
                'Push up to jump, diagonally too.',
                'Push down in mid-air to drop down.',
            ],
        },
        choosePlayer: {
            loadError: 'Unable to load the character portraits.',
            loadingPortraits: 'Loading characters…',
            pickCharacter: 'Select a character',
            pickDifficulty: 'Select the difficulty',
            difficultyLabels: { easy: 'Easy', medium: 'Medium', hard: 'Hard' },
        },
        chooseGuilty: {
            title: 'Who is the culprit?',
            concluded: 'Case closed!',
            footage: 'Here’s the footage from the day of the kidnapping…',
        },
        suspected: {
            title: 'Suspect files',
            hint: 'Click the photo to change the note',
            statusPending: 'To be assessed',
            statusNeutral: 'Neutral',
            statusExcluded: 'Ruled out',
            statusSuspect: 'Suspect',
            noNotes: 'No notes available.',
        },
        guiltyPopup: {
            askSure: 'Are you sure who the culprit is?',
            allCluesFound: 'You’ve found all the clues! Time to choose the culprit.',
        },
        menu: {
            music: 'Music',
            effects: 'Effects',
            on: 'On',
            off: 'Off',
        },
    },
}
