const fallbackQuotes = [
  { text: "Believe in yourself!", author: "Unknown" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
  { text: "Great things never come from comfort zones.", author: "Unknown" },
  { text: "Dream it. Wish it. Do it.", author: "Unknown" },
  { text: "Stay positive. Work hard. Make it happen.", author: "Unknown" },
  { text: "Success is not for the lazy.", author: "Unknown" },
  { text: "Don’t stop until you’re proud.", author: "Unknown" },
  { text: "Your limitation—it’s only your imagination.", author: "Unknown" },
  { text: "Sometimes later becomes never. Do it now.", author: "Unknown" },
  { text: "The harder you work for something, the greater you’ll feel when you achieve it.", author: "Unknown" },
  { text: "Don’t wait for opportunity. Create it.", author: "Unknown" },
  { text: "Little things make big days.", author: "Unknown" },
  { text: "Dream bigger, Do bigger.", author: "Unknown" },
  { text: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "Your only limit is you.", author: "Unknown" },
  { text: "Don’t be afraid to give up the good to go for the great.", author: "John D. Rockefeller" },
  { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
  { text: "Believe you can and you’re halfway there.", author: "Theodore Roosevelt" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman" },
  { text: "Your only limit is your mind.", author: "Unknown" },
  { text: "Small steps every day.", author: "Unknown" },
  { text: "Don’t wait. The time will never be just right.", author: "Napoleon Hill" },
  { text: "Hustle in silence. Let your success be the noise.", author: "Unknown" },
  { text: "Make each day your masterpiece.", author: "John Wooden" },
  { text: "Opportunities don’t happen. You create them.", author: "Chris Grosser" },
  { text: "Be so good they can’t ignore you.", author: "Steve Martin" },
  { text: "Dream bigger than yesterday.", author: "Unknown" },
  { text: "Fall seven times and stand up eight.", author: "Japanese Proverb" },
  { text: "Life is tough but so are you.", author: "Unknown" },
  { text: "The harder you work for something, the greater you’ll feel when you achieve it.", author: "Unknown" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "Don’t wait for the perfect moment. Take the moment and make it perfect.", author: "Unknown" },
  { text: "Be fearless in the pursuit of what sets your soul on fire.", author: "Unknown" },
  { text: "Success is not in what you have, but who you are.", author: "Bo Bennett" },
  { text: "Your passion is waiting for your courage to catch up.", author: "Isabelle Lafleche" },
  { text: "Push beyond your comfort zone.", author: "Unknown" },
  { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
  { text: "Don’t just dream. Do.", author: "Unknown" },
  { text: "Take the risk or lose the chance.", author: "Unknown" }
];

const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");

// Load quote on page load and button click
function loadQuote() {
  fetch('https://api.quotable.io/random')
    .then(response => response.json())
    .then(data => {
      quoteElement.innerText = `"${data.content}"`;
      authorElement.innerText = `– ${data.author}`;
    })
    .catch(() => {
      const randomIndex = Math.floor(Math.random() * fallbackQuotes.length);
      const randomQuote = fallbackQuotes[randomIndex];
      quoteElement.innerText = `"${randomQuote.text}"`;
      authorElement.innerText = `– ${randomQuote.author}`;
    });
}

// Initial load
loadQuote();

// On button click
document.getElementById("new-quote").addEventListener("click", loadQuote);
