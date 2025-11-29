AI Book Recommendation & Mood-Matching Agent

An intelligent Flask-based AI application that recommends books based on the user's mood, preferred genre, and also generates motivational quotes.
This project blends Google Gemini AI, a clean UI, and practical agentic behavior to give users personalized, meaningful reading suggestions.

⭐ Features
✅ Mood-Based Book Recommendations
Users enter a mood (happy, sad, stressed, excited), and the AI suggests books that match the emotional tone.

✅ Genre Filter
Select a genre like Romance, Thriller, Fantasy, Horror, etc., and the agent tailors recommendations accordingly.

✅ Smart Book Summaries
Each book includes:
Title
Author
Genre
A short summary
Why it matches the mood

✅ Quote Generator (Bonus Feature)
A separate agent generates short motivational/inspirational quotes based on mood.

✅ Fast, Clean UI
White-theme, modern interface built with:
HTML
CSS
JavaScript

✅ AI-Powered Backend
Flask server connected to Google Gemini API (gemini-2.0-flash).

🧠 Architecture Overview
┌──────────────────────┐
│       Frontend       │
│  HTML + CSS + JS     │
│ Inputs (Mood, Genre) │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│      Flask API       │
│ /ask → Book Agent    │
│ /quote → Quote Agent │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│   Google Gemini AI   │
│  (gemini-2.0-flash)  │
└──────────────────────┘

🚀 How to Run the Project Locally
1. Clone the repository
git clone https://github.com/zero-one1/book-recommendation-agent

2. Install dependencies
pip install -r requirements.txt

3. Create a .env file
Inside your project folder, create:
GOOGLE_API_KEY=your_secret_key_here

⚠️ Never upload your .env to GitHub.
Add this line to .gitignore:
.env

4. Run the Flask app
python app.py

5. Open in browser
http://127.0.0.1:5000

📁 Project Structure
📂 AI-Book-Agent
│── app.py
│── requirements.txt
│── README.md
│── .env   (ignored)
│
├── agent/
│     ├── book_agent.py
│     └── quote_agent.py
│
├── templates/
│     └── index.html
│
└── static/
      ├── styles.css
      └── script.js

🛡️ Security Notes
API keys must ALWAYS be in .env
Never upload .env to GitHub
Always include .gitignore

📜 License
This project is open-source and free to use
