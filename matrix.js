(function () {
    const canvas = document.getElementById('matrix-bg');
    const ctx    = canvas.getContext('2d');

    /* ── Config ─────────────────────────────────────────── */
    const FONT_SIZE   = 13;
    const CHARS       = '01';
    const BASE_SPEED  = 0.12;        // más lento (era 0.3)
    const SPEED_RANGE = 0.18;        // menos variación (era 0.5)
    const HEAD_ALPHA  = 1.0;
    const TRAIL_LEN   = 18;
    const BG_ALPHA    = 0.04;        // fade más suave (era 0.06)
    const GLOBAL_OPA  = 0.28;        // más transparente (era 0.45)
    const GLITCH_PROB = 0.0008;      // menos glitch (era 0.0015)
    const FPS_CAP     = 20;          // máximo fotogramas por segundo
    const FRAME_MS    = 1000 / FPS_CAP;

    /* ── Estado ──────────────────────────────────────────── */
    let W, H, cols;
    let drops = [], speeds = [], chars = [];
    let lastTime = 0;

    function randomChar() {
        return CHARS[Math.floor(Math.random() * CHARS.length)];
    }

    function init() {
        W    = canvas.width  = window.innerWidth;
        H    = canvas.height = window.innerHeight;
        cols = Math.floor(W / FONT_SIZE);
        drops = []; speeds = []; chars = [];
        for (let i = 0; i < cols; i++) {
            drops[i]  = Math.random() * -(H / FONT_SIZE);
            speeds[i] = BASE_SPEED + Math.random() * SPEED_RANGE;
            chars[i]  = randomChar();
        }
    }

    window.addEventListener('resize', init);
    init();

    /* ── Loop con throttle de FPS ────────────────────────── */
    function draw(timestamp) {
        requestAnimationFrame(draw);

        // Saltar frame si no pasó suficiente tiempo
        if (timestamp - lastTime < FRAME_MS) return;
        lastTime = timestamp;

        ctx.fillStyle = `rgba(10, 12, 14, ${BG_ALPHA})`;
        ctx.fillRect(0, 0, W, H);
        ctx.font = `${FONT_SIZE}px "JetBrains Mono", monospace`;

        for (let i = 0; i < cols; i++) {
            const y = Math.floor(drops[i]);
            const x = i * FONT_SIZE;

            if (Math.random() < GLITCH_PROB) chars[i] = randomChar();

            // Cola
            for (let t = 1; t <= TRAIL_LEN; t++) {
                const ty = y - t;
                if (ty < 0) continue;
                const ratio = 1 - t / TRAIL_LEN;
                const alpha = ratio * ratio * GLOBAL_OPA;
                const green = Math.floor(80 + 102 * ratio);
                ctx.fillStyle = `rgba(28, ${green}, ${Math.floor(green * 0.84)}, ${alpha})`;
                ctx.fillText(randomChar(), x, ty * FONT_SIZE);
            }

            // Líder
            if (y >= 0 && y * FONT_SIZE <= H) {
                ctx.fillStyle = `rgba(220, 255, 245, ${HEAD_ALPHA * GLOBAL_OPA * 2})`;
                ctx.fillText(chars[i], x, y * FONT_SIZE);
            }

            drops[i] += speeds[i];

            if (drops[i] * FONT_SIZE > H + TRAIL_LEN * FONT_SIZE) {
                if (Math.random() > 0.1) {
                    drops[i]  = Math.random() * -(TRAIL_LEN * 3);
                    speeds[i] = BASE_SPEED + Math.random() * SPEED_RANGE;
                    chars[i]  = randomChar();
                }
            }
        }
    }

    requestAnimationFrame(draw);
})();
