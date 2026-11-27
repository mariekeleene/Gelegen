
const grid = document.querySelector("#pixel-grid");

// Afmetingen van de lampjes
const pixelSize = 10;
const gap = 8;

// Genereer het volledige grid
function buildGrid() {

    const padding = window.innerWidth <= 480 ? 24 : 40;

    const availableWidth = window.innerWidth - padding;
    const availableHeight = window.innerHeight - padding;

    // Bereken hoeveel lampjes op het scherm passen
    const columns = Math.max(
        1,
        Math.floor((availableWidth + gap) / (pixelSize + gap))
    );

    const rows = Math.max(
        1,
        Math.floor((availableHeight + gap) / (pixelSize + gap))
    );

    // Geef het grid het juiste aantal kolommen
    grid.style.setProperty("--columns", columns);

    // Verwijder het bestaande grid
    grid.replaceChildren();

    // Maak nieuwe pixels aan
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < columns * rows; i++) {

        const pixel = document.createElement("span");
f
        pixel.className = "pixel";

        fragment.appendChild(pixel);
    }

    grid.appendChild(fragment);
}

// Opnieuw berekenen bij schermverandering
let resizeFrame;

window.addEventListener("resize", () => {

    cancelAnimationFrame(resizeFrame);

    resizeFrame = requestAnimationFrame(buildGrid);

});

// Start het grid
buildGrid();
