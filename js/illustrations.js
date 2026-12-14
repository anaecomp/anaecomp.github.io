// Engineering Illustrations
const illustrations = [
    {
        src: "images/illustrations/pcb.svg",
        alt: "Printed circuit board illustration"
    },
    {
        src: "images/illustrations/transmission.svg",
        alt: "Electrical transmission tower illustration"
    },
    {
        src: "images/illustrations/oscilloscope.svg",
        alt: "Oscilloscope displaying a sinusoidal waveform"
    }
];

// Select the illustration element
const illustration = document.getElementById("engineering-illustration");

// Initialize the current illustration
let currentIndex = 0;

// Animation timing in milliseconds
const drawingDuration = 7000;
const displayDuration = 2000;
const fadeDuration = 1000;



// Animate a group of SVG elements
function drawGroup(elements, startTime, duration) {

    elements.forEach((element, index) => {

        const length = element.getTotalLength();

        // Stagger elements within the group
        const stagger = (index / elements.length) * duration * 0.5;

        // Initially hide the element
        element.style.strokeDasharray = length;
        element.style.strokeDashoffset = length;

        // Draw the element
        element.style.animation =
            `drawLine ${duration * 0.5}ms ease-in-out ${startTime + stagger}ms forwards`;

    });

}

// Animate the PCB sequentially by component
function drawPCB() {

    // Respect reduced motion preferences
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    // Construction lines
    const guides = illustration.querySelector("#guides");

    // PCB exterior
    const board = illustration.querySelectorAll(
        "#board rect, #board polyline"
    );

    // Mounting holes
    const holes = illustration.querySelectorAll(
        "#board ellipse, #board path"
    );

    // Copper traces
    const traces = illustration.querySelectorAll(
        "#traces polyline, #traces ellipse"
    );

    // Electronic components
    const components = illustration.querySelector("#components");

    // Separate the central microcontroller
    const parts = Array.from(components.children);

    const microcontroller = parts.slice(79, 84);

    const remainingComponents = [
        ...parts.slice(0, 79),
        ...parts.slice(84)
    ];

    // Collect drawable shapes within each component
    function getShapes(parts) {
        return parts.flatMap(part =>
            part.tagName === "g"
                ? Array.from(part.querySelectorAll(
                    "path, polygon, rect, circle, ellipse, polyline"
                ))
                : [part]
        );
    }

    // Fade in construction lines
        // Fade in construction lines alongside the board
    guides.animate(
        [
            { opacity: 0 },
            { opacity: 0.48 }
        ],
        {
            duration: 1000,
            delay: 4000,
            fill: "both"
        }
    );

    // Drawing sequence
    drawGroup(getShapes(microcontroller), 0, 1500);
    drawGroup(traces, 1500, 2500);
    drawGroup(board, 4000, 1000);
    drawGroup(holes, 5000, 500);
    drawGroup(getShapes(remainingComponents), 5500, 1500);

}

// Animate the transmission tower
function drawTransmissionTower() {

    // Respect reduced motion preferences
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    // Construction lines
    const guides = illustration.querySelector("#guides");

    // Steel lattice structure
    const tower = illustration.querySelector("#tower");

    // Crossarms and insulators
    const crossarmGroups = illustration.querySelectorAll(
        "#crossarms > g"
    );

    // Transmission lines
    const conductors = illustration.querySelectorAll(
        "#conductors path:not([stroke-dasharray])"
    );

    // Separate structural components
    const crossarms = [];
    const insulators = [];

    crossarmGroups.forEach(group => {

        const elements = Array.from(group.children);

        elements.forEach((element, index) => {

            if (index % 9 < 2) {
                crossarms.push(element);
            } else {
                insulators.push(element);
            }

        });

    });

    // Fade in construction lines
    guides.animate(
        [
            { opacity: 0 },
            { opacity: 0.45 }
        ],
        {
            duration: 500,
            fill: "both"
        }
    );

    // Drawing sequence
    tower.style.animation = "buildTower 3s linear both";
    drawGroup(crossarms, 3000, 1000);
    drawGroup(insulators, 4000, 1000);
    drawGroup(conductors, 5000, 2000);

}

// Animate the oscilloscope
function drawOscilloscope() {

    // Respect reduced motion preferences
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    // Construction lines
    const guides = illustration.querySelector("#guides");

    // Exterior housing
    const housing = illustration.querySelectorAll(
        "#housing path, #housing rect"
    );

    // Display frame
    const display = illustration.querySelectorAll(
        "#display rect"
    );

    // Buttons, knobs and connectors
    const controls = illustration.querySelectorAll(
        "#controls path, #controls rect, #controls circle"
    );

    // Display grid
    const grid = illustration.querySelector("#display g");

    // Sinusoidal waveform
    const waveform = illustration.querySelector("#waveform");

    // Fade in construction lines
    guides.animate(
        [
            { opacity: 0 },
            { opacity: 0.46 }
        ],
        {
            duration: 500,
            fill: "both"
        }
    );

    // Draw oscilloscope components
    drawGroup(housing, 0, 2000);
    drawGroup(display, 2000, 1000);
    drawGroup(controls, 3000, 2000);

    // Fade in display grid
    grid.animate(
        [
            { opacity: 0 },
            { opacity: 0.55 }
        ],
        {
            duration: 500,
            delay: 5000,
            fill: "both"
        }
    );

    // Draw sinusoidal waveform
    const length = waveform.getTotalLength();

    waveform.style.strokeDasharray = length;
    waveform.style.strokeDashoffset = length;

    waveform.style.animation =
        "drawLine 1500ms linear 5500ms forwards";

}

// Select the appropriate drawing animation
function drawIllustration() {

    switch (currentIndex) {

        case 0:
            drawPCB();
            break;

        case 1:
            drawTransmissionTower();
            break;

        case 2:
            drawOscilloscope();
            break;

    }
}

// Load the current SVG illustration
async function loadIllustration() {

    // Get the current illustration
    const currentIllustration = illustrations[currentIndex];

    // Retrieve the SVG file
    const response = await fetch(currentIllustration.src);

    if (!response.ok) {
        throw new Error("Could not load " + currentIllustration.src);
    }

    // Convert the SVG file into text
    const svgText = await response.text();

    // Insert the SVG code into the website
    illustration.innerHTML = svgText;

    // Update the accessibility description
    illustration.setAttribute("aria-label", currentIllustration.alt);

    // Draw the newly loaded illustration
    drawIllustration();

}

// Rotate between engineering illustrations
async function rotateIllustration() {

    // Fade out the completed illustration
    illustration.classList.add("fade-out");

    // Wait for the fade to finish
    await new Promise(resolve => setTimeout(resolve, fadeDuration));

    // Advance to the next illustration
    currentIndex = (currentIndex + 1) % illustrations.length;

    // Load and draw the next illustration
    await loadIllustration();

    // Restore visibility
    illustration.classList.remove("fade-out");

    // Schedule the next rotation
    setTimeout(rotateIllustration, drawingDuration + displayDuration);

}

// Initialize the illustration sequence
export async function initializeIllustrations() {

    // Load the first illustration
    await loadIllustration();

    // Respect reduced motion preferences
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    // Schedule the first rotation
    setTimeout(rotateIllustration, drawingDuration + displayDuration);

}