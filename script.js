



const PASSWORD = "02022025"; 

const BUNNY_LIBRARY_ID  = 555546;

const doorData = {
   
   1:{
        title: "BackToTheRoots",
        type: "video", 
        video: "videos/door1.mp4",
        bunnyId: "a77998dc-4432-4f73-9433-4c29c530bf4c"

   },
   2:{
        title: "Life is good",
        type: "video", 
        video: "videos/door2.mp4",
        bunnyId: "883bf86c-972e-4e8f-8527-1ee389fd0892"
    
   },
   3:{
        title: "ffm",
        type: "video", 
        video: "videos/door3.mp4",
        bunnyId: "e305e681-7707-482a-94ee-cf4bcc7b1617"
   },
   4:{
        title: "bella italia",
        type: "video", 
        video: "videos/door4.mp4",
        bunnyId: "08ec1009-f81e-4d3f-979c-5edfb87aff80"
   },
   5:{
        title: "Bounogiorno",
        type: "video", 
        video: "videos/door5.mp4",
        bunnyId: "f7706b25-bf4c-4cb9-83e1-f63ade802c94"
   },
   6:{
        title: "wildpieseln",
        type: "video", 
        video: "videos/door6.mp4",
        bunnyId: "fa75872e-aa01-4ce9-8393-28fcee7d8231"
   },
   7:{
        title: "Outfitcheck",
        type: "video", 
        video: "videos/door7.mp4",
        bunnyId: "ba0e5e7d-cb8f-47e5-af1c-42631c15ebc4"
   },
   8:{
        title: "ciao kakao",
        type: "video", 
        video: "videos/door8.mp4",
        bunnyId: "d9a31e44-906e-4a73-8828-6ba8754504bd"
   },
   9:{
        title: "short break",
        type: "video", 
        video: "videos/door9.mp4",
        bunnyId: "56cc11cd-713c-48fb-ab35-f68a83e0cdda"
   },
   10:{
        title: "weiter gehts",
        type: "video", 
        video: "videos/door10.mp4",
        bunnyId:"4b77e34d-703c-42cb-871b-539a760b6569"
   },
   11:{
        title: "Sneak peak",
        type: "video", 
        video: "videos/door11.mp4",
        bunnyId: "2ab13d08-3306-4e64-bbdf-6a6701e841aa"
   },
   12:{
        title: "tutto bene",
        type: "video", 
        video: "videos/door12.mp4",
        bunnyId: "bd66b036-fffd-4c9b-98fc-57c136e6feb0"
   },
   13:{
        title: "selamin aleykum",
        type: "video", 
        video: "videos/door13.mp4",
        bunnyId: "6f9e4ae9-beb3-4803-a0d5-c0085e92c8a1"
   },
   14:{
        title: "Bosporus",
        type: "video", 
        video: "videos/door14.mp4",
        bunnyId: "1c9c2e28-581e-4f64-9a20-8ddae493d7c7"
   },
   15:{
        title: "Handyvideos",
        type: "video", 
        video: "videos/door15.mp4",
        bunnyId: "81a900a1-543e-468f-96d6-59d346487171"
   },
   16:{
        title: "Oha erstes mal Muezin gehört",
        type: "video", 
        video: "videos/door16.mp4",
        bunnyId: "a5c0d749-8a2e-4047-9d58-8d550fd397b5"
   },
   17:{
        title: "Gute(schlechte) Preis gemacht",
        type: "video", 
        video: "videos/door17.mp4",
        bunnyId: "a2883c48-0143-4797-9698-a581f62549f2"
   },
   18:{
        title: "surreal",
        type: "video", 
        video: "videos/door18.mp4",
        bunnyId: "ba505d75-56c2-449e-819e-0320ae97c08b"
   },
   19:{
        title: "Hangry in Paris",
        type: "video", 
        video: "videos/door19.mp4",
        bunnyId: "1b0e478c-4169-4f7b-b90c-c31fb29e6185"
   },
   20:{
        title: "paris is häftig",
        type: "video", 
        video: "videos/door20.mp4",
        bunnyId: "5cb435aa-ef74-4c99-b6c2-4b5d66e1593fd"
   },
   21:{
        title: "surreal 2.0",
        type: "video", 
        video: "videos/door21.mp4",
        bunnyId: "347ed20f-8c3f-4c33-a3c8-a55448d5e3fe"
   },
   22:{
        title: "Luxemburg begins",
        type: "video", 
        video: "videos/door22.mp4",
        bunnyId: "223f433f-696e-49d9-8e6c-c21c4cc584d8"
   },
   23:{
        title: "Peak(Ich heule nicht du heulst)",
        type: "video", 
        video: "videos/door23.mp4",
        bunnyId:"37133283-127b-4cf2-9e41-3b5a6a17077a"
   },
   24:{
        title: "24 min of Honorable Mentions",
        type: "video", 
        video: "videos/door24.mp4",
        bunnyId: "a61cd8c7-ee7d-49dd-999d-cd7ab80aa765"
   }
};

const ALLOW_ALL_DAYS = false;

const today = new Date();
const isDecember = today.getMonth() === 11; // Dezember = 11 (Januar = 0)
const todayDate = today.getDate(); // 1-31

// NEU: bereits geöffnete Türen aus dem localStorage lesen
let openedDoors = JSON.parse(localStorage.getItem("openedDoors") || "[]");

const calendar = document.getElementById("calendar");

for (let i = 1; i <= 24; i++) {
    const door = document.createElement("div");
    door.classList.add("door");
    door.textContent = i;

    if (isDecember) {
        if (i === todayDate) {
            door.classList.add("today");
        } else if (i < todayDate) {
            door.classList.add("past");
        } else {
            door.classList.add("future");
        }
    } else {
        door.classList.add("future");
    }

    if (openedDoors.includes(i)) {
        door.classList.add("opened");
    }

    door.addEventListener("click", () => {
        if (!ALLOW_ALL_DAYS && !isDecember) {
            alert("Der Adventskalender ist erst im Dezember aktiv ");
            return;
        }

        if (!ALLOW_ALL_DAYS && i > todayDate) {
            alert(`Dieses Türchen kannst du erst am ${i}. Dezember öffnen `);
            return;
        }

        if (openedDoors.includes(i)) {
            openedDoors = openedDoors.filter(num => num !== i);
            localStorage.setItem("openedDoors", JSON.stringify(openedDoors));
            door.classList.remove("opened");
        } else {
            openedDoors.push(i);
            localStorage.setItem("openedDoors", JSON.stringify(openedDoors));
            door.classList.add("opened");
        }

        // Tür-Inhalt immer anzeigen
        openDoor(i);
    });

    calendar.appendChild(door);
}

// Modal-Elemente
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close");
const modalTitle = document.getElementById("modal-title");
const modalImage = document.getElementById("modal-image");
const modalText = document.getElementById("modal-text");
const modalVideoContainer = document.getElementById("modal-video-container");

// Öffnet ein Türchen und zeigt Titel + Bunny-Video
function openDoor(number) {
    const data = doorData[number];
    if (!data) return;

    modalTitle.textContent = data.title || `Tag ${number}`;
    modalText.textContent = data.text || "";

    // Bild standardmäßig verstecken
    modalImage.classList.add("hidden");
    // alten iframe entfernen (falls vorher eines geladen wurde)
    modalVideoContainer.innerHTML = "";

    if (data.type === "image" && data.image) {
        modalImage.src = data.image;
        modalImage.classList.remove("hidden");
    } else if (data.type === "video" && data.bunnyId) {
        const iframeHtml = `
            <iframe
                src="https://iframe.mediadelivery.net/embed/${BUNNY_LIBRARY_ID}/${data.bunnyId}?autoplay=false"
                style="width: 100%; aspect-ratio: 16 / 9; border: none;"
                loading="lazy"
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
                allowfullscreen>
            </iframe>
        `;
        modalVideoContainer.innerHTML = iframeHtml;
    } else {
        // Falls kein bunnyId gesetzt ist: nur Titel/Text anzeigen
    }

    modal.classList.remove("hidden");
}

// Modal schließen → iframe entfernen (Video stoppt)
closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
    modalVideoContainer.innerHTML = "";
});

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.classList.add("hidden");
        modalVideoContainer.innerHTML = "";
    }
});

// Passwort-Elemente holen
const passwordModal = document.getElementById("password-modal");
const passwordInput = document.getElementById("password-input");
const passwordSubmit = document.getElementById("password-submit");
const passwordError = document.getElementById("password-error");

// Seite blockieren bis Passwort OK ist
window.addEventListener("load", () => {
    passwordInput.value = "";
    passwordModal.classList.remove("hidden"); // Popup zeigen
});

// Klick auf OK
passwordSubmit.addEventListener("click", () => {
    if (passwordInput.value === PASSWORD) {
        passwordModal.classList.add("hidden");
        document.getElementById("main-content").classList.remove("hidden");
        document.body.classList.add("bg-visible");
    } else {
        passwordError.classList.remove("hidden");
        passwordInput.value = "";
    }
});

// Enter-Taste akzeptieren
passwordInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        passwordSubmit.click();
    }
});