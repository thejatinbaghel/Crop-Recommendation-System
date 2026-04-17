# AI Crop Recommendation System (No Database)

A full-stack web application that provides AI-powered, rule-based crop recommendations to farmers based on soil composition, weather, and location. Built with React.js, Tailwind CSS, Express.js, and the Google Gemini API.

## Features
- **AI-Powered Recommendations:** Analyzes N, P, K, pH, Rainfall, etc., to suggest the top 3 crops.
- **Strictly No Database:** All state processing and memory is done in-memory or on the client-side context.
- **Bilingual Interface:** Supports English and Hindi.
- **Agriculture Chatbot:** Floating AI assistant to answer any farming-related questions.
- **Rule Engine Validation:** Applies hard rules before AI inference (e.g., removing water-intensive crops in low rainfall areas).
- **Modern Responsive UI:** Glassmorphism, animations, and clean Tailwind visuals.

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, Lucide React
- **Backend:** Node.js, Express.js, cors
- **AI Integration:** Google Gemini API (`@google/genai` sdk) 

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- Gemini API Key ([Get one here](https://aistudio.google.com/))

### 1. Backend Setup
1. Navigate to the `server` folder:
```bash
cd server
```
2. Install dependencies:
```bash
npm install
```
3. Copy `.env.example` to `.env` and configure your API key:
```env
PORT=5000
GEMINI_API_KEY=your_real_api_key
```
4. Start the server:
```bash
node server.js
```
The server will start on `http://localhost:5000`.

### 2. Frontend Setup
1. Open a new terminal and navigate to the `client` folder:
```bash
cd client
```
2. Install dependencies:
```bash
npm install
```
3. Start the development server:
```bash
npm run dev
```
4. Open the displayed local URL (typically `http://localhost:5173`) in your browser.

## Usage
1. Enter your field parameters or click **"Auto-fill Sample Data"**.
2. Click **"Get Recommendations"** to see crop analysis in categorized cards.
3. Use the floating chat button on the bottom right to ask follow-up questions.
4. Toggle translations at the top right.
