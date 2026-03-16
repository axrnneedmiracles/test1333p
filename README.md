# AstroGlow

Welcome to AstroGlow, your personal celestial companion for daily zodiac insights. This is a Next.js application built with TypeScript, Tailwind CSS, and ShadCN UI components. It uses Genkit to provide AI-powered daily horoscopes.

## ✨ Features

- **Personalized Dashboard**: Displays information about your selected Zodiac sign.
- **Daily Cosmic Insight**: Get a unique, AI-generated horoscope every day.
- **Zodiac Guide**: Explore all twelve zodiac signs and their characteristics.
- **Sleek, Modern UI**: A beautiful, responsive design with a dark theme.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd <repository-name>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Set up Environment Variables:**
    This project uses Google's Gemini model via Genkit to generate daily insights. You'll need a Gemini API key.

    - Create a file named `.env` in the root of the project.
    - Add your API key to it:
      ```
      GEMINI_API_KEY=your_gemini_api_key_here
      ```
    - You can get an API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

    Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## 🛠️ Scripts

- `dev`: Starts the Next.js development server.
- `build`: Builds the application for production.
- `start`: Starts a Next.js production server.
- `lint`: Lints the project files using Next.js's built-in ESLint configuration.
- `typecheck`: Runs TypeScript to check for type errors.
