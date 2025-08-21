# Setup Instructions for DermDetect

## Prerequisites
- Node.js installed on your system
- A Google Gemini API key

## Step 1: Get Your API Key
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy the API key

## Step 2: Configure Your API Key
1. Open `config.js` in the project root
2. Replace `'your_api_key_here'` with your actual API key
3. Save the file

## Step 3: Install Dependencies
```bash
npm install
```

## Step 4: Start the Development Server
```bash
npm run dev
```

## Step 5: Open in Browser
The application will open at `http://localhost:5173` (or another port if 5173 is busy)

## Important Notes
- Never commit your API key to version control
- The `config.js` file is already in `.gitignore` to prevent accidental commits
- For production, use environment variables instead of client-side configuration

## Troubleshooting
- If you get an API key error, make sure `config.js` is properly configured
- If the page doesn't load, check that the development server is running
- Make sure all dependencies are installed with `npm install`
