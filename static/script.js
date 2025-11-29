function cleanMarkdown(text) {
  return text
    .replace(/\*\*Title:\*\*\s*/gi, "<div class='book-title'>📘 <b>")
    .replace(/\*\*Author:\*\*\s*/gi, "<div class='book-author'>👤 ")
    .replace(/\*\*Genre:\*\*\s*/gi, "<div class='book-genre'>🏷 ")
    .replace(/\*\*Summary:\*\*\s*/gi, "<div class='book-summary'><b>📝 Summary:</b> ")
    .replace(/\*\*Why it's good for this mood:\*\*\s*/gi, "<div class='book-why'><b>💡 Why it's recommended:</b> ")
    
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")

    .replace(/$/gm, "</div><br>");
}

const moodQuotes = {
  happy: [
    "“Happiness is not something ready-made. It comes from your own actions.” – Dalai Lama",
    "“The more you praise and celebrate your life, the more there is in life to celebrate.” – Oprah Winfrey",
    "“Choose to be optimistic, it feels better.” – Dalai Lama"
  ],
  sad: [
    "“Tears are words that need to be written.” – Paulo Coelho",
    "“Every man has his secret sorrows which the world knows not.” – Henry Longfellow",
    "“Sometimes you will never know the value of a moment until it becomes a memory.” – Dr. Seuss"
  ],
  calm: [
    "“Peace comes from within. Do not seek it without.” – Buddha",
    "“The nearer a man comes to a calm mind, the closer he is to strength.” – Marcus Aurelius",
    "“Slow down and everything you are chasing will come around and catch you.” – John De Paola"
  ],
  romantic: [
    "“You are my today and all of my tomorrows.” – Leo Christopher",
    "“We loved with a love that was more than love.” – Edgar Allan Poe",
    "“Whatever our souls are made of, his and mine are the same.” – Emily Brontë"
  ],
  mystery: [
    "“The world is full of obvious things which nobody by any chance ever observes.” – Sherlock Holmes",
    "“Facts are the enemy of truth.” – Don Quixote",
    "“Not all questions have answers.” – Unknown"
  ],
  default: [
    "“A room without books is like a body without a soul.” – Cicero",
    "“Books are a uniquely portable magic.” – Stephen King",
    "“Reading is a conversation. All books talk. But a good book listens as well.” – Mark Haddon"
  ]
};


function getMoodQuote(mood) {
  const m = mood.toLowerCase();
  const list = moodQuotes[m] || moodQuotes["default"];
  return list[Math.floor(Math.random() * list.length)];
}


async function getBooks() {
  const mood = document.getElementById("mood").value.trim();
  const genre = document.getElementById("genre").value.trim();
  const resultBox = document.getElementById("result");
  const loader = document.getElementById("loader");

  if (!mood) {
    resultBox.innerHTML = "<b>Please enter your mood.</b>";
    resultBox.classList.remove("hidden");
    return;
  }

  resultBox.classList.add("hidden");
  loader.classList.remove("hidden");
  resultBox.innerHTML = "";

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch("/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mood: mood, genre: genre }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);
    loader.classList.add("hidden");

    if (!res.ok) {
      let errText = `Request failed: ${res.status} ${res.statusText}`;
      try {
        const j = await res.json();
        if (j && j.response) errText = j.response;
      } catch (e) {}
      resultBox.innerHTML = `<b>Error:</b> ${errText}`;
      resultBox.classList.remove("hidden");
      return;
    }

    const json = await res.json();

    resultBox.innerHTML = json.response


      ? cleanMarkdown(json.response)
      : "No response.";
     
const quote = getMoodQuote(mood);

resultBox.innerHTML += `<br><br>
  <div class="quote-box">
    <i>${quote}</i>
  </div>`;

    resultBox.classList.remove("hidden");

  } catch (err) {
    clearTimeout(timeoutId);
    loader.classList.add("hidden");

    if (err.name === "AbortError") {
      resultBox.innerHTML = "<b>Request timed out.</b>";
    } else {
      resultBox.innerHTML = `<b>Network/server error:</b> ${err.message}`;
    }
    resultBox.classList.remove("hidden");
  }
}



