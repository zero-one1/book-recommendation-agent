
from flask import Flask, render_template, request, jsonify
from agent.book_agent import generate_book_response
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/ask", methods=["POST"])
def ask():
    try:
        data = request.get_json(force=True)

        mood = data.get("mood", "").strip()
        genre = data.get("genre", "").strip()

        if not mood:
            return jsonify({"response": "Please provide a mood."}), 400

        response_text = generate_book_response(mood, genre)

        return jsonify({"response": str(response_text)})

    except Exception as e:
        return jsonify({"response": f"Server error: {e}"}), 500


if __name__ == "__main__":
    app.run(debug=True)
