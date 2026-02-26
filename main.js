// 1. THE DATABASE: A Directed Graph of 10P Moves
const db = {
    "full_guard": {
        name: "Full Guard",
        type: "Base Position",
        desc: "Standard closed guard. You need to break their posture to initiate the system.",
        options: ["rubber_guard", "lockdown"]
    },
    // --- RUBBER GUARD BRANCH ---
    "rubber_guard": {
        name: "Rubber Guard",
        type: "Control",
        desc: "You have your leg high across their back/neck, breaking their posture entirely. Hand is hugging the knee.",
        options: ["mission_control"]
    },
    "mission_control": {
        name: "Mission Control",
        type: "Control",
        desc: "Leg is secure over the shoulder. You are holding your own ankle. Their posture is completely broken.",
        options: ["new_york", "zombie"]
    },
    "new_york": {
        name: "New York",
        type: "Transition",
        desc: "You clear their defense and hug your own knee to tighten the trap.",
        options: ["chill_dog", "crackhead_control"]
    },
    "chill_dog": {
        name: "Chill Dog",
        type: "Setup",
        desc: "Foot is tucked under their chin, trapping their arm completely. You are ready to finish.",
        options: ["gogoplata", "omoplata"]
    },
    "gogoplata": {
        name: "Gogoplata",
        type: "Submission",
        desc: "Shin goes across the throat. Pull down on the head. Tap or snap.",
        options: [] // Empty array means end of the line!
    },
    "omoplata": {
        name: "Omoplata",
        type: "Submission",
        desc: "You clear the head and attack the trapped shoulder. Sit up and finish the lock.",
        options: []
    },
    "zombie": {
        name: "Zombie",
        type: "Transition",
        desc: "You swim your hand inside their bicep to pin their hand to the mat.",
        options: ["dead_orchard"]
    },
    "dead_orchard": {
        name: "Dead Orchard",
        type: "Submission",
        desc: "Both of their arms are trapped inside a high triangle. Finish the triangle or attack the arms.",
        options: []
    },
    "crackhead_control": {
        name: "Crackhead Control",
        type: "Transition",
        desc: "You pass the ankle from one hand to the other behind their head to change the angle.",
        options: []
    },
    // --- HALF GUARD BRANCH ---
    "lockdown": {
        name: "The Lockdown",
        type: "Half Guard",
        desc: "You weave your legs through theirs from half guard to completely immobilize their trapped leg.",
        options: ["electric_chair"]
    },
    "electric_chair": {
        name: "Electric Chair",
        type: "Sweep / Sub",
        desc: "You dive under their free leg and stretch them out in a massive groin stretch.",
        options: ["electric_sweep", "vaporizer"]
    },
    "electric_sweep": {
        name: "Electric Sweep",
        type: "Sweep",
        desc: "You use the lockdown tension to roll them over and end up in top position.",
        options: []
    },
    "vaporizer": {
        name: "The Vaporizer",
        type: "Submission",
        desc: "A brutal calf slice / heel hook hybrid from the electric chair position.",
        options: []
    }
};

// 2. THE STATE
// We store the flow as an array. It always starts at full_guard.
let currentPath = ["full_guard"]; 

// 3. THE UI RENDERER
function renderScreen() {
    // Look at the very last item in our path array to see where we currently are
    const currentMoveId = currentPath[currentPath.length - 1];
    const moveData = db[currentMoveId];

    // A. Update the Main Card
    document.getElementById("move-name").innerText = moveData.name;
    document.getElementById("move-type").innerText = moveData.type;
    document.getElementById("move-desc").innerText = moveData.desc;

    // B. Build the Breadcrumb Trail
    const breadcrumbsDiv = document.getElementById("breadcrumbs");
    breadcrumbsDiv.innerHTML = ""; // Clear old trail
    
    currentPath.forEach((id, index) => {
        // Create the text for the move
        const crumb = document.createElement("span");
        // If it's the last item, make it bright green
        crumb.className = (index === currentPath.length - 1) ? "crumb active" : "crumb";
        crumb.innerText = db[id].name;
        breadcrumbsDiv.appendChild(crumb);

        // Add the ">" separator if it's not the last item
        if (index < currentPath.length - 1) {
            const sep = document.createElement("span");
            sep.className = "crumb-separator";
            sep.innerText = " > ";
            breadcrumbsDiv.appendChild(sep);
        }
    });

    // C. Generate the Next Buttons
    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = ""; // Clear old buttons

    // If there are no options left, show the finish line!
    if (moveData.options.length === 0) {
        optionsContainer.innerHTML = "<p style='color:#4ade80; font-size:1.2rem; text-align:center; padding: 20px;'>🏁 Sequence Complete</p>";
    } else {
        // Loop through the options and build a button for each one
        moveData.options.forEach(nextMoveId => {
            const btn = document.createElement("button");
            btn.className = "btn-option";
            // Grab the clean name from the database
            btn.innerHTML = `${db[nextMoveId].name} <span>→</span>`;
            
            // When clicked, push the new move into the path array and re-render!
            btn.onclick = () => {
                currentPath.push(nextMoveId);
                renderScreen();
            };
            optionsContainer.appendChild(btn);
        });
    }
}

// 4. THE RESET BUTTON
function resetFlow() {
    currentPath = ["full_guard"];
    renderScreen();
}

// Kick off the app for the very first time
renderScreen();
