const loveNotes = [
    "You are my favorite notification every single day, Mrs. Spongebob! ❤️",
    "Lending you my phone at the ODeL office was the luckiest moment of my life.",
    "Two weeks of waiting for you was worth every single second.",
    "I can never get enough of your smile and your sweet small mouth made for kissing 😘",
    "Your height, your body size, your heart—everything about you is perfection to me.",
    "No matter how busy life gets, you will always be my priority, Eudine."
];

function showNewNote() {
    const noteElement = document.getElementById("random-note");
    if (noteElement) {
        const randomIndex = Math.floor(Math.random() * loveNotes.length);
        noteElement.textContent = loveNotes[randomIndex];
    }
}
