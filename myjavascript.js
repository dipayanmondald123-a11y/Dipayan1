// script.js
const openBtn = document.getElementById('open-btn');
const resetBtn = document.getElementById('reset-btn');
const envelope = document.getElementById('envelope');
const birthdayCard = document.getElementById('birthday-card');

// When user clicks the gift
openBtn.addEventListener('click', () => {
    envelope.classList.add('hidden');
    birthdayCard.classList.remove('hidden');
    createConfetti(); // Optional flair
});

// When user wants to close it
resetBtn.addEventListener('click', () => {
    birthdayCard.classList.add('hidden');
    envelope.classList.remove('hidden');
});

// Simple function to alert a surprise
function createConfetti() {
    console.log("Confetti time! 🎉");
    // You could add a confetti library here later!
}