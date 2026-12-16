import { Cameras, type Scene } from 'phaser';

const transitionDuration = 500;
const fadeDuration = transitionDuration / 2;

export function fadeToScene(scene: Scene, target: string, data?: object) {
    // La scena uscente resta sopra quella in caricamento fino al nero.
    if (scene.scene.transition({ target, data, moveBelow: true, duration: fadeDuration })) {
        scene.cameras.main.fadeOut(fadeDuration);
    }
}

// transition() non accetta come destinazione la scena stessa: la riavvio dopo il nero.
export function fadeRestartScene(scene: Scene) {
    const camera = scene.cameras.main;
    camera.once(Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => scene.scene.restart());
    // Forzata, così interrompe anche una dissolvenza in entrata ancora in corso.
    camera.fade(fadeDuration, 0, 0, 0, true);
}

export function fadeInScene(scene: Scene) {
    if (scene.sys.isTransitionIn()) {
        scene.events.once('transitioncomplete', () => scene.cameras.main.fadeIn(fadeDuration));
    } else {
        // Primo avvio o caricamento terminato dopo la transizione.
        scene.cameras.main.fadeIn(transitionDuration);
    }
}
