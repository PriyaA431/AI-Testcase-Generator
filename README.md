# AI Test Case Generator

An intelligent web application that generates test cases automatically from code snippets or uploaded files using AI.

---

### Frontend
- React (Vite)
- CSS (Custom styling)

### Backend
- Python (Flask)
- Google Gemini API

---

#### 🔑 Create Gemini API Key

1. Go to: https://aistudio.google.com/app/prompts/new_chat 
2. Sign in with your Google account  
3. Click **Create API Key**  
4. Copy the generated key  

---

#### Add API Key to `.env`

Create a `.env` file inside the `backend` folder:
add API_KEY="your_key"

---

##  Setup Instructions

### 🔹 1. Clone the repository

git clone https://github.com/PriyaA431/AI-Testcase-Generator.git

## ⚙️ Build Frontend (React → Flask Integration)

 - install node to your system
 - create react app
 - run App.jsx file with command **npm run dev**
After completing frontend development, build the React app so Flask can serve it.

### 🔹 Build Command
'npm run build'

## ▶️ Run the Backend

After building the frontend, start the Flask server:
install all necessary packages: pip install -r requirements.txt
run this cammand : 'python app.py'


## 📌 Usage Guidelines

Once the application is running:

- Enter your code in the editor or upload a file
- Click **Generate Test Cases**
- The system will generate structured test cases automatically

### 📂 Supported File Types

Only the following file formats are supported:

- Python (`.py`)
- JavaScript (`.js`)
- Java (`.java`)
- C# (`.cs`)

> ⚠️ Uploading unsupported file types will display an error message.


## 🧪 Sample Files

You can test the application using sample files provided in the `samples/` folder.
