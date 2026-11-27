
const grid = document.querySelector("#pixel-grid");

const pixelSize = 10;
const gap = 8;

let isDrawing = false;

// Kleurvolgorde
const colors = [
    "off",
    "active",
    "yellow",
    "red",
    "green",
    "blue"
];

// Pixelstanden bewaren
let pixelStates = JSON.parse(
    localStorage.getItem("pixelStates") || "{}"
);

// Voorkomt dat dezelfde pixel tijdens één sleepbeweging
// meerdere keren van kleur verandert.
let paintedPixels = new Set();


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

        // Eerder opgeslagen kleur herstellen
        const savedColor = pixelStates[i] || "off";
        setPixelColor(pixel, savedColor);

        // Klik of sleep over een pixel
        pixel.addEventListener("pointerdown", (event) => {

            event.preventDefault();

            isDrawing = true;
            paintedPixels.clear();

            paintPixel(pixel, i);

        });

        // Kleuren tijdens slepen
        pixel.addEventListener("pointerenter", () => {

            if (isDrawing) {
                paintPixel(pixel, i);
            }

        });

        fragment.appendChild(pixel);
    }

    grid.appendChild(fragment);
}


// Kleur toepassen
function setPixelColor(pixel, color) {

    pixel.classList.remove(
        "active",
        "yellow",
        "red",
        "green",
        "blue"
    );

    if (color !== "off") {
        pixel.classList.add(color);
    }

}


// Pixel naar volgende kleur veranderen
function paintPixel(pixel, index) {

    // Deze pixel is al geraakt tijdens deze sleepbeweging
    if (paintedPixels.has(index)) {
        return;
    }

    paintedPixels.add(index);

    const currentColor = pixelStates[index] || "off";

    const currentIndex = colors.indexOf(currentColor);

    const nextIndex = (currentIndex + 1) % colors.length;

    const nextColor = colors[nextIndex];

    // Nieuwe kleur toepassen
    setPixelColor(pixel, nextColor);

    // Opslaan
    pixelStates[index] = nextColor;

    localStorage.setItem(
        "pixelStates",
        JSON.stringify(pixelStates)
    );

}


// Stop met tekenen zodra de muisknop losgelaten wordt
window.addEventListener("pointerup", () => {

    isDrawing = false;
    paintedPixels.clear();

});

window.addEventListener("pointercancel", () => {

    isDrawing = false;
    paintedPixels.clear();

});


// Grid opnieuw bouwen bij schermverandering
let resizeFrame;

window.addEventListener("resize", () => {

    cancelAnimationFrame(resizeFrame);

    resizeFrame = requestAnimationFrame(buildGrid);

});


// Start
buildGrid();
