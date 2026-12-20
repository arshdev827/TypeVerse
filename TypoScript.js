// =====================================
// DOM ELEMENTS
// =====================================

const textInput = document.querySelector(".editor-input");

const previewText = document.querySelector(".preview-text");

const effectOptions = document.querySelectorAll(".effect-option");

const cssOutput = document.querySelector(".css-info code");

const copyButton = document.querySelector(".copy-button");


// =====================================
// EFFECT COLLECTION
// =====================================

const effects = {

    "3D": {
        className: "effect-3d",

        css: `text-shadow:
    2px 2px #777,
    4px 4px #666,
    6px 6px #555,
    8px 8px #444,
    10px 10px #333;`
    },


    "Gradient": {
        className: "effect-gradient",

        css: `background: linear-gradient(
    90deg,
    #ff00cc,
    #6b5cff,
    #00eaff
);
color: transparent;
background-clip: text;
-webkit-background-clip: text;`
    },

    "Fire": {
        className: "effect-fire",
        css: `color: #ff4500;
text-shadow:
    0 0 5px #ff4500,
    0 0 15px #ff6600,
    0 0 30px #ff0000;`
    },


    "Outline": {
        className: "effect-outline",

        css: `color: transparent;
-webkit-text-stroke: 2px white;`
    },


    "Neon": {
        className: "effect-neon",

        css: `color: white;
text-shadow:
    0 0 5px #c8ff00,
    0 0 15px #c8ff00,
    0 0 35px #c8ff00;`
    },


    "Glitch": {
        className: "effect-glitch",

        css: `color: white;
text-shadow:
    -4px 0 #ff004c,
    4px 0 #00eaff;`
    },


    "Retro": {
        className: "effect-retro",

        css: `color: #ffb000;
text-shadow:
    3px 3px #ff0055,
    6px 6px #7b2cff;`
    },


    "Metallic": {
        className: "effect-metallic",

        css: `background: linear-gradient(
    180deg,
    #ffffff,
    #777,
    #ffffff,
    #444
);
color: transparent;
background-clip: text;
-webkit-background-clip: text;`
    },


    "Shadow": {
        className: "effect-shadow",

        css: `color: #c8ff00;
text-shadow: 12px 12px 0 #333;`
    },


    "Chrome": {
        className: "effect-chromatic",

        css: `color: white;
text-shadow:
    -3px -2px #ff004c,
    3px 2px #00eaff;`
    },


    "Glass": {
        className: "effect-glass",

        css: `color: rgba(255,255,255,.3);
-webkit-text-stroke: 1px rgba(255,255,255,.8);
text-shadow: 0 0 25px rgba(255,255,255,.2);`
    },


    "Italic": {
        className: "effect-italic",

        css: `font-style: italic;
letter-spacing: -5px;`
    },


    "Bold": {
        className: "effect-bold",

        css: `font-family: "Anton", sans-serif;
font-weight: 900;
letter-spacing: 2px;`
    },


    "Wave": {
        className: "effect-wave",

        css: `color: #c8ff00;
text-shadow: 0 -8px 15px rgba(200,255,0,.3);
transform: skewY(-5deg);`
    }


};


// =====================================
// CURRENT EFFECT
// =====================================

let currentEffect = "3D";


// =====================================
// UPDATE PREVIEW TEXT
// =====================================

textInput.addEventListener("input", () => {

    previewText.textContent =
        textInput.value || "TYPE SOMETHING";

});


// =====================================
// APPLY TYPOGRAPHY EFFECT
// =====================================

function applyEffect(effectName) {

    const selectedEffect = effects[effectName];

    if (!selectedEffect) return;


    // Remove previous effect classes

    previewText.classList.remove(
        ...Object.values(effects).map(effect => effect.className)
    );


    // Apply selected effect

    previewText.classList.add(selectedEffect.className);


    // Update CSS output

    cssOutput.textContent = selectedEffect.css;


    // Remember current effect

    currentEffect = effectName;


    // Update active button

    effectOptions.forEach(option => {

        const isActive =
            option.querySelector("strong").textContent === effectName;

        option.classList.toggle("active", isActive);

    });

}


// =====================================
// EFFECT BUTTON EVENTS
// =====================================

effectOptions.forEach(option => {

    option.addEventListener("click", () => {

        const effectName =
            option.querySelector("strong").textContent.trim();

        applyEffect(effectName);

    });

});


// =====================================
// COPY CSS
// =====================================

copyButton.addEventListener("click", async () => {

    const css = effects[currentEffect].css;

    try {

        await navigator.clipboard.writeText(css);

        copyButton.textContent = "COPIED ✓";

        copyButton.style.background = "#ffffff";

        setTimeout(() => {

            copyButton.textContent = "COPY CSS ↗";

            copyButton.style.background = "";

        }, 1500);

    } catch (error) {

        console.error("Clipboard error:", error);

        copyButton.textContent = "COPY FAILED";

    }

});


// =====================================
// INITIALIZE WEBSITE
// =====================================

applyEffect("3D");