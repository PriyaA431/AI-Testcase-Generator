import time

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from flask import Flask
from google import genai
import os
from dotenv import load_dotenv

load_dotenv()


# fetching API key
API_KEY = os.getenv("API_KEY")
if not API_KEY:
    raise ValueError("API_KEY not found in .env")

client = genai.Client(api_key=API_KEY)

app = Flask(__name__, static_folder='../dist', template_folder='../dist')
CORS(app)

@app.route('/')
def home():
    return send_from_directory('../dist', 'index.html')

@app.route('/<path:path>')
def send_static(path):
    return send_from_directory('../dist', path)

@app.route('/generate-test-cases', methods=['POST'])
def generate_test_cases():

    uploaded_file = request.files.get('file')

    code_snippet = request.form.get('snippet')

    #  read file content
    if uploaded_file and uploaded_file.filename:
        file_content = uploaded_file.read().decode('utf-8')
        test_cases = generate_test_cases_for_code(file_content)
        return jsonify({'test_cases': test_cases, 'source': 'file'})

    # read code snippet
    elif code_snippet:
        test_cases = generate_test_cases_for_code(code_snippet)
        return jsonify({'test_cases': test_cases, 'source': 'snippet'})

    # If neither is provided, return an error
    else:
        return jsonify({'error': 'No code snippet or file provided'}), 400

def generate_test_cases_for_code(code):
    """
    Generate test cases using Gemini API.
    """
    try:
        for attempt in range(3): 
            try:
                response = client.models.generate_content(
                    model="gemini-2.5-flash",
                    contents=f"""Generate high-quality, clean, and well-formatted test cases for the following code. strictly no explanation\n{code}""")
                return response.text if hasattr(response, "text") else "No response"

            except Exception as e:
                if "503" in str(e):
                    time.sleep(2) 
                else:
                    raise e

        return "Server busy. Please try again."

    except Exception as e:
        return f"Error generating test cases: {str(e)}"

if __name__ == '__main__':
    app.run(debug=True)

