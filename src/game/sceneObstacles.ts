import type { Rect } from '@/helpers/firstSceneLayout';

const ATTRIBUTE = 'data-scene-obstacle';

// Elementi HTML sopra il canvas che i personaggi della FirstScene non devono coprire.
export const sceneObstacleProps = { [ATTRIBUTE]: '' };

export const SCENE_OBSTACLES_CHANGED = 'scene-obstacles-changed';

export function measureSceneObstacles(canvas: HTMLCanvasElement, width: number, height: number): Rect[]
{
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return [];
    const scaleX = width / bounds.width;
    const scaleY = height / bounds.height;
    return Array.from(document.querySelectorAll<HTMLElement>(`[${ATTRIBUTE}]`), element => {
        const rect = visibleRect(element);
        return {
            left: (rect.left - bounds.left) * scaleX,
            top: (rect.top - bounds.top) * scaleY,
            right: (rect.right - bounds.left) * scaleX,
            bottom: (rect.bottom - bounds.top) * scaleY,
        };
    }).filter(rect => rect.right > rect.left && rect.bottom > rect.top);
}

// Con object-fit: contain l'immagine visibile può essere più piccola del suo box.
function visibleRect(element: HTMLElement): Rect
{
    const rect = element.getBoundingClientRect();
    if (!(element instanceof HTMLImageElement) || !element.naturalWidth || !element.naturalHeight ||
        getComputedStyle(element).objectFit !== 'contain') return rect;
    const scale = Math.min(rect.width / element.naturalWidth, rect.height / element.naturalHeight);
    const width = element.naturalWidth * scale;
    const height = element.naturalHeight * scale;
    const left = rect.left + (rect.width - width) / 2;
    const top = rect.top + (rect.height - height) / 2;
    return { left, top, right: left + width, bottom: top + height };
}
