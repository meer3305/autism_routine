# RoutineAI - AI-Driven Routine Adaptation for Children with ASD

Transform daily routines into visual stories with AI. Create personalized flashcards and videos to help children with Autism Spectrum Disorder adapt to new experiences with confidence.

## Project Overview

RoutineAI is a comprehensive application designed to help children with autism spectrum disorder (ASD) navigate daily routines through engaging, AI-powered visual narratives and interactive learning experiences.

### Key Features
- **AI-Powered Flashcard Generation** - Mistral AI creates personalized learning flashcards
- **Social Story Generator** - Generates 5-step stories for any situation using Mistral AI
- **Therapist Dashboard** - AI-driven behavioral insights and progress reports
- **18+ Pre-built Routines** - From morning routines to special celebrations
- **Video Integration** - Each routine step can have accompanying videos
- **Therapist Assistant** - Generate behavioral insights and export reports
- **Multi-language Support** - Support for multiple languages
- **Rewards System** - Gamified learning experience

## Environment Setup

### Required Environment Variables

Create a `.env.local` file with the following:

```
VITE_MISTRAL_API_KEY=your_mistral_api_key_here
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
VITE_GEMINI_API_KEY=optional_gemini_key_if_using_gemini
VITE_DEMO_MODE=true
```

### Mistral AI Setup

1. Get your API key from [Mistral AI Console](https://console.mistral.ai/)
2. Add the key to your `.env.local` as `VITE_MISTRAL_API_KEY`
3. The following Mistral models are used:
   - `mistral-large-latest` - For all AI generation tasks (flashcards, stories, insights)

## 18 Built-in Routines

### Daily Routines
- Morning Routine
- Bedtime Routine
- Daily Essential Routine
- Lunchtime Routine

### Transitions & Outings
- Getting Ready for School
- Grocery Shopping
- Visit to the Dentist
- Doctor Checkup

### Self-Care & Health
- Bath Time Ritual
- Medicine Time

### Activities & Recreation
- Playground Fun
- Movie Night
- Sports Practice

### Learning & Development
- Homework Time

### Social & Family
- Playing with Sibling
- Birthday Celebration

## How to Edit This Code

**Use your preferred IDE**

You can clone this repo and work on it directly using your favorite code editor.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

## Routine videos (recordings)

Step-by-step routines can show your own MP4 recordings instead of generated videos.

1. **Put your MP4s in `api/recordings/`**  
   Use the names from `api/recordings/README.md` (e.g. `brush_teeth.mp4`, `wake_up.mp4`, or the fallback names like `brushing your teeth.mp4`).

2. **Run the API locally** (for "Use my recording" to work in dev):
   ```sh
   cd api
   pip install -r requirements.txt
   uvicorn index:app --reload --host 0.0.0.0 --port 8000
   ```
   Keep this running in a separate terminal.

3. **Run the frontend** (from the project root):
   ```sh
   npm run dev
   ```
   The app will proxy `/api` to the backend on port 8000. Open the app, add a routine from the library, open it, and click **"Use my recording"** on a step to attach the matching video.

4. **Deploying (e.g. Vercel)**  
   - Commit your MP4 files in `api/recordings/` (e.g. `wakingup.mp4`, `brushing your teeth.mp4`, `night clothes.mp4`) so they are deployed with the API.
   - The API uses **only** these recordings (no moviepy/HuggingFace), so "Use my recording" works without FUNCTION_INVOCATION_FAILED.
   - After pulling these changes, **redeploy** so the lightweight API and your recordings are live. If you see "No recording found", add the matching file and redeploy.

## Edit a file directly in GitHub

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

## Use GitHub Codespaces

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- **Frontend**: Vite, TypeScript, React, shadcn-ui, Tailwind CSS
- **Backend**: FastAPI (Python), Supabase
- **AI Integration**: Mistral AI API
- **Video Processing**: FFmpeg (for server-side video operations)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS with custom themes

## How to Deploy This Project

Deploy to your preferred platform (Vercel, AWS, Heroku, etc.) by following their documentation. Ensure environment variables for Mistral AI and Supabase are properly configured.

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel project settings:
   - `VITE_MISTRAL_API_KEY`
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Deploy with a single click

### Custom Domain

To connect a custom domain to your deployment, follow your host provider's documentation.
