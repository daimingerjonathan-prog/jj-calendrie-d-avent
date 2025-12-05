



const PASSWORD = "02022025"; 
const doorData = {
   
   1:{
        title: "BackToTheRoots",
        type: "video", 
        video: "videos/door1.mp4"
   },
   2:{
        title: "Life is good",
        type: "video", 
        video: "videos/door2.mp4"
   },
   3:{
        title: "ffm",
        type: "video", 
        video: "videos/door3.mp4"
   },
   4:{
        title: "bella italia",
        type: "video", 
        video: "videos/door4.mp4"
   },
   5:{
        title: "Bounogiorno",
        type: "video", 
        video: "videos/door5.mp4"
   },
   6:{
        title: "wildpieseln",
        type: "video", 
        video: "videos/door6.mp4"
   },
   7:{
        title: "Outfitcheck",
        type: "video", 
        video: "videos/door7.mp4"
   },
   8:{
        title: "ciao kakao",
        type: "video", 
        video: "videos/door8.mp4"
   },
   9:{
        title: "short break",
        type: "video", 
        video: "videos/door9.mp4"
   },
   10:{
        title: "weiter gehts",
        type: "video", 
        video: "videos/door10.mp4"
   },
   11:{
        title: "Sneak peak",
        type: "video", 
        video: "videos/door11.mp4"
   },
   12:{
        title: "tutto bene",
        type: "video", 
        video: "videos/door12.mp4"
   },
   13:{
        title: "selamin aleykum",
        type: "video", 
        video: "videos/door13.mp4"
   },
   14:{
        title: "Bosporus",
        type: "video", 
        video: "videos/door14.mp4"
   },
   15:{
        title: "Handyvideos",
        type: "video", 
        video: "videos/door15.mp4"
   },
   16:{
        title: "Oha erstes mal Muezin gehört",
        type: "video", 
        video: "videos/door16.mp4"
   },
   17:{
        title: "Gute(schlechte) Preis gemacht",
        type: "video", 
        video: "videos/door17.mp4"
   },
   18:{
        title: "surreal",
        type: "video", 
        video: "videos/door18.mp4"
   },
   19:{
        title: "Hangry in Paris",
        type: "video", 
        video: "videos/door19.mp4"
   },
   20:{
        title: "paris is häftig",
        type: "video", 
        video: "videos/door20.mp4"
   },
   21:{
        title: "surreal 2.0",
        type: "video", 
        video: "videos/door21.mp4"
   },
   22:{
        title: "Luxemburg begins",
        type: "video", 
        video: "videos/door22.mp4"
   },
   23:{
        title: "Peak(Ich heule nicht du heulst)",
        type: "video", 
        video: "videos/door23.mp4"
   },
   24:{
        title: "24 min of Honorable Mentions",
        type: "video", 
        video: "videos/door24.mp4"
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

    // Klassen setzen je nach Datum (zum späteren Stylen in CSS)
    if (isDecember) {
        if (i === todayDate) {
            door.classList.add("today");    // heutiges Türchen
        } else if (i < todayDate) {
            door.classList.add("past");     // vergangene Tage
        } else {
            door.classList.add("future");   // zukünftige Tage
        }
    } else {
        // außerhalb des Dezembers alles "future"
        door.classList.add("future");
    }
        // NEU: Falls dieses Türchen schon einmal geöffnet wurde → als geöffnet markieren
    if (openedDoors.includes(i)) {
        door.classList.add("opened");
    }


    // Klick-Logik: erst prüfen, ob Tag schon da ist
    door.addEventListener("click", () => {
        // Nur im Dezember aktiv
        if (!ALLOW_ALL_DAYS && !isDecember) {
            alert("Der Adventskalender ist erst im Dezember aktiv ");
            return;
        }

        // Türchen gehört zur Zukunft → noch gesperrt
        if (!ALLOW_ALL_DAYS && i > todayDate) {
            alert(`Dieses Türchen kannst du erst am ${i}. Dezember öffnen `);
            return;
        }
        // Markierung toggeln (an/aus)
        if (openedDoors.includes(i)) {
        // schon geöffnet → wieder entfernen
            openedDoors = openedDoors.filter(num => num !== i);
            localStorage.setItem("openedDoors", JSON.stringify(openedDoors));
            door.classList.remove("opened");
        } else {
            // noch nicht geöffnet → als geöffnet markieren
            openedDoors.push(i);
            localStorage.setItem("openedDoors", JSON.stringify(openedDoors));
            door.classList.add("opened");
        }

// Tür-Inhalt trotzdem immer anzeigen
openDoor(i);

    });

    calendar.appendChild(door);
}

const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close");
const modalTitle = document.getElementById("modal-title");
const modalImage = document.getElementById("modal-image");
const modalText = document.getElementById("modal-text");
const modalVideo = document.getElementById("modal-video");

function openDoor(number) {
    const data = doorData[number];
    if (!data) return;

    modalTitle.textContent = data.title || `Tag ${number}`;
    modalText.textContent = data.text || "";

    // Erstmal beides verstecken
    modalImage.classList.add("hidden");
    modalVideo.classList.add("hidden");
    modalVideo.pause();

    if (data.type === "image") {
        // Bild anzeigen
        modalImage.src = data.image;
        modalImage.classList.remove("hidden");
    } else if (data.type === "video") {
        // Video anzeigen
        modalVideo.src = data.video;
        modalVideo.classList.remove("hidden");
    }

    modal.classList.remove("hidden");
}

closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
    modalVideo.pause();
});

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.classList.add("hidden");
        modalVideo.pause();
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
        // main-content anzeigen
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

