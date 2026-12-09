export type Difficulty = 'easy' | 'medium' | 'hard';

export const GAME_CONFIG = {
    playerSpeed: 300,
    jumpVelocity: -700,
    playerGravityY: 600,

    bombVelocityXLimits: [-300, -100],
    bombVelocityYLimits: [70, 90],
    bombBounceLimits: [0.95, 1],

    initialLives: 3,

    starsCount: 12,
    starStepX: 70,
    scoreForClue: 12,

    hitInvulnerabilityMs: 2000,

    maxRecoverableLives:3,

    defaultScale: 0.8,

    bombEveryX: {
        easy: 3,
        medium: 2,
        hard: 1,
    } satisfies Record<Difficulty, number>,
};