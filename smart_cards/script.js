const members = {
    "1": {
        name: "Αντώνης Μαγκαφάς",
        role: "Software",
        image: "./images/member1.jpg",
        bio: "Έκανα αίτηση γιατί αγαπώ τη ρομποτική και τον προγραμματισμό. Έμαθα να δουλεύω σε ομάδα και να λύνω προβλήματα. Την επόμενη φορά θα αφιέρωνα περισσότερο χρόνο στις δοκιμές."
    },
    "2": {
        name: "Πανταζής Λουκάς Βουζαξάκης",
        role: "Programming (HTML, CSS, JS) & Hardware",
        image: "./images/member2.jpg",
        bio: "Ήθελα να δοκιμάσω τις γνώσεις μου στον κώδικα, αλλά και στην κατασκευή του ρομπότ. Απέκτησα εμπειρία στην επίλυση προβλημάτων υπό πίεση. Την επόμενη φορά θα αφιέρωνα περισσότερο χρόνο στις δοκιμές."
    },
    // μέλη 3 έως 9 με την ίδια μορφή
    "10": {
        name: "Ειρήνη ...",
        role: "Outreach & Social Media",
        image: "./images/member10.jpg",
        bio: "Με ενδιέφερε η επικοινωνία της ομάδας. Έμαθα πώς να οργανώνω δράσεις. Την επόμενη φορά θα έκανα περισσότερες επαφές με χορηγούς."
    }
};

const FALLBACK_IMAGE = "./logos-images/blured-face.svg"; // προσάρμοσε το path

const params = new URLSearchParams(window.location.search);
const memberId = params.get("id") || "1";
const member = Object.hasOwn(members, memberId) ? members[memberId] : null;

const imgEl = document.getElementById("member-img");
const nameEl = document.getElementById("member-name");
const roleEl = document.getElementById("member-role");
const bioEl = document.getElementById("member-bio");

if (member) {
    imgEl.onerror = () => {
        imgEl.onerror = null; // αποφυγή ατέρμονου loop
        imgEl.src = FALLBACK_IMAGE;
    };
    imgEl.src = member.image;
    imgEl.alt = "Φωτογραφία: " + member.name;
    nameEl.textContent = member.name;
    roleEl.textContent = member.role;
    bioEl.textContent = member.bio;
    document.title = member.name + " - Hex Wizards";
} else {
    imgEl.src = FALLBACK_IMAGE;
    nameEl.textContent = "Το μέλος δεν βρέθηκε";
    roleEl.textContent = "";
    bioEl.textContent = "Επιλέξτε ένα έγκυρο μέλος από τη σελίδα της ομάδας.";
    document.title = "Το μέλος δεν βρέθηκε - Hex Wizards";
}