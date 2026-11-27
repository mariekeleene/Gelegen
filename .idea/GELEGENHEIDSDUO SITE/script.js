
const grid = document.querySelector("#pixel-grid");

const pixelSize = 10;
const gap = 8;

let isDrawing = false;
let currentAction = true;

// Grid genereren
function buildGrid() {

    const padding = window.innerWidth <= 480 ? 24 : 40;

    const availableWidth = window.innerWidth - padding;
    const availableHeight = window.innerHeight - padding;

    const columns = Math.max(
        1,
        Math.floor((availableWidth + gap) / (pixelSize + gap))
    );

    const rows = Math.max(
        1,
        Math.floor((availableHeight + gap) / (pixelSize + gap))
    );

    grid.style.setProperty("--columns", columns);

    grid.replaceChildren();

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < columns * rows; i++) {

        const pixel = document.createElement("span");

        pixel.className = "pixel";

        // Klik of sleep over een pixel
        pixel.addEventListener("pointerdown", (event) => {
            event.preventDefault();

            isDrawing = true;

            // Bepaal of we gaan kleuren of wissen
            currentAction = !pixel.classList.contains("active");

            paintPixel(pixel);
        });

        // Kleuren tijdens slepen
        pixel.addEventListener("pointerenter", () => {
            if (isDrawing) {
                paintPixel(pixel);
            }
        });

        fragment.appendChild(pixel);
    }

    grid.appendChild(fragment);
}

// Pixel kleuren of wissen
function paintPixel(pixel) {

    pixel.classList.toggle("active", currentAction);

}

// Stop met tekenen zodra de muisknop losgelaten wordt
window.addEventListener("pointerup", () => {
    isDrawing = false;
});

window.addEventListener("pointercancel", () => {
    isDrawing = false;
});

// Grid opnieuw bouwen bij schermverandering
let resizeFrame;

window.addEventListener("resize", () => {

    cancelAnimationFrame(resizeFrame);

    resizeFrame = requestAnimationFrame(buildGrid);

});

// Start
buildGrid();
