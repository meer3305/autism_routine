# Local Video System Guide

## Overview

The routine application now uses **local MP4 videos** stored in `server/recordings/` instead of YouTube URLs. This gives you complete control over the animations and ensures they work perfectly with your application.

## How It Works

### 1. **AI-Generated Videos** (Automatic)
These steps automatically show "Generate AI video" button when no video is available:
- Wake up
- Brush teeth
- Get dressed
- Eat breakfast
- Read a book

These steps generate videos dynamically using the AI video generation system.

### 2. **Local MP4 Videos** (From server/recordings)
All other routine steps expect MP4 files in `server/recordings/`. The system automatically maps step titles/descriptions to video filenames.

## How to Add Videos

### Step 1: Prepare Your MP4 Files

Place MP4 video files in: `server/recordings/`

Example filenames:
```
server/recordings/
├── wash_hands.mp4
├── bath_time.mp4
├── pajamas.mp4
├── pack_backpack.mp4
├── homework.mp4
├── doctor_visit.mp4
├── play.mp4
└── ... (more videos)
```

### Step 2: Video Mapping

The system automatically maps routine steps to video files using keyword matching based on the pattern from `src/utils/videoMapping.ts`:

**Example Mappings:**
- "Wash hands" → `wash_hands.mp4`
- "Bath time" → `bath_time.mp4`
- "Put on pajamas" → `pajamas.mp4`
- "Pack backpack" → `pack_backpack.mp4`
- "Go to doctor" → `doctor_visit.mp4`

### Step 3: How Videos Are Served

When a routine step has a video filename (e.g., `wash_hands.mp4`), the application:
1. Serves it from `/api/videos/wash_hands.mp4`
2. Displays it in a video player with standard controls
3. User can play/pause/fullscreen as needed

## Available Video Mappings

Here's the complete list of keyword → filename mappings:

### Hygiene & Self-Care
- "wash hands", "hand washing", "clean hands" → `wash_hands.mp4`
- "bath", "bathing", "shower", "wash body" → `bath_time.mp4`
- "get undressed", "take off clothes" → `undress.mp4`

### Bedtime & Clothing
- "pajamas", "sleepwear", "night clothes" → `pajamas.mp4`
- "shoes", "put on shoes" → `shoes.mp4`

### School & Education
- "pack backpack", "school bag" → `pack_backpack.mp4`
- "homework", "study", "studying" → `homework.mp4`

### Meals
- "sit down", "sit at table" → `sit_at_table.mp4`
- "eat slowly", "eating", "table manners" → `eat_slowly.mp4`
- "drink water" → `drink_water.mp4`

### Medical & Activities
- "doctor", "doctor visit", "clinic" → `doctor_visit.mp4`
- "dentist", "dental" → `dentist.mp4`
- "medicine", "medication" → `medicine.mp4`

### Play & Activities
- "play games", "playground", "playtime" → `play.mp4`
- "exercise", "warm up", "stretch" → `exercise.mp4`
- "movie", "watch movie" → `movie_time.mp4`

### Social Skills & Transitions
- "clean up", "tidy" → `clean_up.mp4`
- "go to", "travel", "car" → `travel.mp4`
- "share", "sharing", "take turns" → `social_skills.mp4`
- "wait", "waiting" → `waiting.mp4`
- "watch quietly", "listen" → `quiet_listening.mp4`
- "reward", "celebrate" → `celebration.mp4`
- "take a break", "relax" → `break_relax.mp4`
- "emotion", "feelings" → `emotions.mp4`
- "cooperate", "work together" → `cooperation.mp4`
- "grocery", "shopping" → `grocery_shopping.mp4`
- "birthday", "party" → `birthday_party.mp4`

## Using the System

### Manual Video Entry
When creating/editing a routine, you can:
1. Enter a video filename directly (e.g., `wash_hands.mp4`)
2. Or use "Auto-fill Videos" button to automatically map available videos

### Auto-Fill Feature
In CreateRoutine page:
1. Click "Auto-fill Videos" button
2. System scans steps and maps to available video files
3. AI video steps (wake up, brush teeth, etc.) are skipped
4. Non-AI steps get assigned video filenames if mapping exists

### Video Display
In RoutineDetail and Child pages:
- If step has video filename: displays `<video>` player with controls
- If step is AI video (no filename): shows "Generate AI video" button
- Videos play inline with standard browser controls

## Important Notes

### 1. **Video File Naming**
- Use lowercase with underscores: `wash_hands.mp4` ✓
- Avoid spaces and special characters: `Wash Hands.mp4` ✗

### 2. **Keyword Matching**
- Matching is case-insensitive and uses partial string matching
- Longer/more specific keywords match first
- If no mapping exists, video must be added manually

### 3. **Server API**
Videos are served at: `/api/videos/{filename}`

Example:
- `wash_hands.mp4` → `/api/videos/wash_hands.mp4`

### 4. **Adding New Mappings**
To add support for new step types:

Edit `src/utils/videoMapping.ts`:
```typescript
const PROMPT_TO_VIDEO: Record<string, string> = {
  // Add your new mapping:
  "your step keyword": "your_video_file.mp4",
  // ...
};
```

### 5. **Database Usage**
- `flashcards.video_url` field stores the filename (e.g., `wash_hands.mp4`)
- Not a full URL, just the filename
- Server converts to full path when serving

## Testing

To test the video system:

1. **Add a test MP4** to `server/recordings/wash_hands.mp4`
2. **Create a routine** with "Wash hands" step
3. **Click Auto-fill Videos** → should map to the file
4. **View the routine** → should show video player with your MP4
5. **Click Play** → video should play

## Troubleshooting

### Video Not Showing
- Check filename matches mapping in `videoMapping.ts`
- Verify MP4 exists in `server/recordings/`
- Check browser console for errors
- Ensure server is serving `/api/videos/` endpoint

### Video Not Playing
- Verify MP4 file is valid and not corrupted
- Check file permissions
- Check browser console for CORS issues
- Try playing directly at `/api/videos/filename.mp4`

### Wrong Video Assigned
- Check keyword matching in `videoMapping.ts`
- Longer keywords should match first
- Add more specific keywords if needed
- Manually edit flashcard video_url if auto-match fails

## System Components

1. **`src/utils/videoMapping.ts`** - Contains all keyword↔filename mappings
2. **`src/utils/bulkVideoUpdate.ts`** - Bulk update utility for flashcards
3. **`src/pages/CreateRoutine.tsx`** - Routine creation with auto-fill
4. **`src/pages/RoutineDetail.tsx`** - Displays videos in video player
5. **`src/pages/Child.tsx`** - Child-friendly video display
6. **`server/recordings_resolver.py`** - Python backend for recording resolution

## Advanced: Custom Video Server Endpoint

If you need to change where videos are served from, edit in `src/utils/videoMapping.ts`:

```typescript
export function getVideoUrl(filename: string): string {
  // Change this path based on your server setup
  return `/api/videos/${filename}`;
}
```

Then use this function when building video URLs in components.
