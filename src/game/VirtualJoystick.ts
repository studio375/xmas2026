type Direction = 'left' | 'right' | 'up' | 'down';
export type DirectionKeys = Record<Direction, { isDown: boolean }>;

export class VirtualJoystick {
    private readonly base = document.createElement('div');
    private readonly thumb = document.createElement('span');
    private readonly keys: DirectionKeys = {
        left: { isDown: false }, right: { isDown: false },
        up: { isDown: false }, down: { isDown: false },
    };
    private pointer: number | null = null;
    private readonly listeners = new AbortController();

    constructor(parent: HTMLElement) {
        const { base } = this;
        const options = { signal: this.listeners.signal };
        base.className = 'virtual-joystick';
        base.append(this.thumb);
        parent.append(base);
        base.addEventListener('pointerdown', event => {
            if (this.pointer !== null) return;
            this.pointer = event.pointerId;
            base.setPointerCapture(event.pointerId);
            this.move(event);
        }, options);
        base.addEventListener('pointermove', this.move, options);
        const release = (event: PointerEvent) => {
            if (event.pointerId === this.pointer) this.reset();
        };
        base.addEventListener('pointerup', release, options);
        base.addEventListener('pointercancel', release, options);
        base.addEventListener('lostpointercapture', release, options);
        window.addEventListener('blur', this.reset, options);
    }

    createCursorKeys() { return this.keys; }

    private move = (event: PointerEvent) => {
        if (event.pointerId !== this.pointer) return;
        const bounds = this.base.getBoundingClientRect();
        const radius = bounds.width / 2;
        const x = event.clientX - bounds.left - radius;
        const y = event.clientY - bounds.top - radius;
        const distance = Math.hypot(x, y);
        const threshold = Math.max(radius * 0.21, distance * Math.sin(Math.PI / 8));
        this.keys.left.isDown = x < -threshold;
        this.keys.right.isDown = x > threshold;
        this.keys.up.isDown = y < -threshold;
        this.keys.down.isDown = y > threshold;
        const travel = Math.min(1, radius * 0.62 / (distance || 1));
        this.thumb.style.transform = `translate(${x * travel}px, ${y * travel}px)`;
    };

    private reset = () => {
        const id = this.pointer;
        this.pointer = null;
        if (id !== null && this.base.hasPointerCapture(id)) this.base.releasePointerCapture(id);
        for (const key of Object.values(this.keys)) key.isDown = false;
        this.thumb.style.transform = '';
    };

    setVisible(visible: boolean) {
        this.base.hidden = !visible;
        if (!visible) this.reset();
    }

    destroy() {
        this.reset();
        this.listeners.abort();
        this.base.remove();
    }
}
