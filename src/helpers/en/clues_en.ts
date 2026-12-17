
import type { ClueVariable } from "../it/gameData";


// suspected = characters compatible with the clue
// exclusivityLevel = number of characters ruled out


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
    // 1. HOURS
    // ==========================================
    {
        id: 1,
        text: 'According to the reconstruction, the kidnapping took place around 5:45 pm.',
        suspected: [1, 2, 3, 4, 7, 8],
    },
    {
        id: 2,
        text: 'The suspect doesn’t always seem to stick to office hours.',
        suspected: [1, 3, 7, 8],
    },
    {
        id: 3,
        text: 'The cameras confirm that, at 5:45 pm, none of the employees still in the office left their desks. So the kidnapper may have already left the studio.',
        suspected: [5, 6, 9],
    },

    // ==========================================
    // 2. ROLE
    // ==========================================
    {
        id: 4,
        text: 'A ransom note with beautifully polished graphics has been found.',
        suspected: [5, 6, 7],
    },
    {
        id: 5,
        text: 'A ransom note with not-so-polished graphics has been found.',
        suspected: [1, 2, 3, 4, 8, 9],
    },
    {
        id: 6,
        text: 'The kidnapper seems to have dropped a Post-it that reads “Call at 10:30 tomorrow”.',
        suspected: [1, 3, 7, 8],
    },
    {
        id: 7,
        text: 'A note has been found with an old reminder that reads “01/12/26  - Website launch”.',
        suspected: [1, 3, 4],
    },
    {
        id: 8,
        text: 'Among the lost items, a sheet listing budget entries and invoices to be issued was also found.',
        suspected: [1, 3, 7, 9],
    },

    // ==========================================
    // 3. APPEARANCE
    // ==========================================
    {
        id: 9,
        text: 'Despite the winter cold, a witness claims to have seen someone strolling around suspiciously in short sleeves.',
        suspected: [1, 2], // only 2 suspects: decide whether to keep it
    },
    {
        id: 10,
        text: 'A witness claims the likely kidnapper walked right past them, and says they noticed an outfit warm enough for the cold.',
        suspected: [3, 4, 5, 6, 7, 8, 9],
    },
    {
        id: 11,
        text: 'A passer-by says they saw someone with their sweatshirt hood up, walking at a brisk pace.',
        suspected: [3, 4, 7],
    },
    {
        id: 12,
        text: 'A witness says they saw someone with a male build lurking near the office shortly before the time of the kidnapping.',
        suspected: [1, 2, 3, 4, 7],
    },
    {
        id: 13,
        text: 'A witness says they saw someone in women’s clothing lurking near the office shortly before the time of the kidnapping.',
        suspected: [5, 6, 8, 9],
    },
    {
        id: 14,
        text: 'After seeing the suspects, the main witness is convinced the kidnapper wasn’t wearing a black sweatshirt or T-shirt.',
        suspected: [1, 4, 5, 6, 7, 8, 9],
    },
    {
        id: 15,
        text: 'A witness is sure the kidnapper wasn’t wearing any hooded clothing.',
        suspected: [1, 2, 5, 6, 8, 9],
    },
    {
        id: 16,
        text: 'A nose pad from a pair of glasses was found at the scene of the kidnapping.',
        suspected: [3, 4, 5, 9],
    },
    {
        id: 17,
        text: 'Forensics found a footprint consistent with a women\'s style of shoe.',
        suspected: [5, 6, 8, 9],
    },
    {
        id: 18,
        text: 'Forensics found a footprint consistent with a men\'s style of shoe.',
        suspected: [1, 2, 3, 4, 7],
    },
    {
        id: 19,
        text: 'A short hair was found on the glove Santa lost during the kidnapping.',
        suspected: [2, 3, 4, 7],
    },
    {
        id: 20,
        text: 'Forensics found a beard hair at the scene of the crime.',
        suspected: [1, 2, 7],
    },
    {
        id: 21,
        text: 'A witness noticed a blue or light blue item of clothing.',
        suspected: [2, 6, 8, 9],
    },

    // ==========================================
    // 4. PETS
    // ==========================================
    {
        id: 22,
        text: 'Forensics found an animal hair near Santa’s sleigh. Tests are still underway to identify where it came from.',
        suspected: [2, 4, 5, 6, 7, 8, 9],
    },
    {
        id: 23,
        text: 'The hair found near the sleigh turns out to be a cat hair.',
        suspected: [2, 5, 8],
    },
    {
        id: 24,
        text: 'The hair found near the sleigh turns out to be a dog hair.',
        suspected: [4, 5, 6, 7, 9],
    },

    // ==========================================
    // 5. MORNING BREAK
    // ==========================================
    {
        id: 25,
        text: 'A few croissant crumbs were found near Santa’s sleigh.',
        suspected: [1, 2, 3, 4, 5, 7, 8],
    },
    {
        id: 26,
        text: 'The glove Santa lost seems to have traces of jam on it.',
        suspected: [1, 3, 4, 5],
    },
    {
        id: 27,
        text: 'The glove Santa lost seems to have traces of chocolate on it.',
        suspected: [2, 7, 8],
    },
    {
        id: 28,
        text: 'A witness claims to have noticed a coffee stain on the suspect’s clothes.',
        suspected: [1, 2, 3, 4, 5, 7, 9],
    },
    {
        id: 29,
        text: 'A witness claims to have noticed a tea or herbal tea stain on the suspect’s clothes.',
        suspected: [1, 4, 6, 8, 9],
    },

    // ==========================================
    // 6. HOBBIES
    // ==========================================
    {
        id: 30,
        text: 'A witness says they saw the main suspect heading to their car with a gym bag.',
        suspected: [1, 3, 5, 8],
    },
    {
        id: 31,
        text: 'A witness says they noticed someone carrying a spare pair of shoes. Maybe they were off to do some sport afterwards.',
        suspected: [1, 3, 4, 5, 7, 8],
    },
    {
        id: 32,
        text: 'The kidnapper probably dropped a joystick near Santa’s sleigh.',
        suspected: [2, 3, 4],
    },
    {
        id: 33,
        text: 'An old invitation was found at the crime scene that reads “Argentina-Spain final tomorrow. How about the match and a barbecue together?”.',
        suspected: [1, 3, 4, 6, 7],
    },
    {
        id: 34,
        text: 'The kidnapper seems to have lost the note with their travel agency appointment to plan summer 2027.',
        suspected: [4, 6, 8, 9],
    },
    {
        id: 35,
        text: 'A local resident says they heard the kidnapper talking about their next hike in the mountains.',
        suspected: [3, 6, 8],
    },
    {
        id: 36,
        text: 'While reconstructing the events, a witness described the suspect as a particularly calm person, rarely one to lose their temper.',
        suspected: [2, 6, 9],
    },
    {
        id: 37,
        text: 'The kidnapper had a note about one of the studio’s very first projects.',
        suspected: [1, 7, 8, 9],
    },
    {
        id: 38,
        text: 'Not far from the crime scene, a cinema ticket from a few days ago was found.',
        suspected: [2, 5, 7, 9],
    },

    // ==========================================
    // 7. FOOD
    // ==========================================
    {
        id: 39,
        text: 'Near Santa’s sleigh, a note was found reminding someone of an appointment with their nutritionist.',
        suspected: [1, 3, 8, 9],
    },
    {
        id: 40,
        text: 'It seems a receipt from the greengrocer’s slipped out of the kidnapper’s pocket.',
        suspected: [1, 3, 4, 5, 6, 8, 9],
    },
];

// Automatically add the exclusivity level
export const DEFINITIVE_CLUES = CLUE_DATABASE.map(clue => ({
    ...clue,
    exclusivityLevel: CHARACTERS.length - clue.suspected.length,
}));
