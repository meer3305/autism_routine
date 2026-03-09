# Video Support for Routines and Steps

## Overview

The application now supports YouTube video animations for both routines and individual steps (flashcards). This feature helps children better understand and visualize what they need to do for each step.

## Features

### 1. **YouTube Video URLs for Steps**
Each step in a routine can now have an associated YouTube video URL. When viewing the routine, users can watch the video to see a visual demonstration of the step.

### 2. **Auto-Fill Videos**
The "Auto-fill Videos" button automatically suggests appropriate YouTube animation videos based on the step title and description. The system uses a curated library of educational videos covering common activities like:
- Morning routines (waking up, brushing teeth, getting dressed)
- Hygiene (hand washing, bathing)
- School activities (going to school, packing backpack)
- Meal times (eating breakfast, lunch, dinner)
- Social activities (doctor visits, haircuts, shopping)
- And many more!

### 3. **Manual Video Entry**
Users can also manually enter any YouTube video URL for custom steps.

## How to Use

### Creating a New Routine with Videos

1. Go to the "Create Routine" page
2. Enter routine details (name, category, icon, description)
3. Add steps to your routine (title, description, icon)
4. For each step:
   - **Option 1**: Click the "Auto-fill Videos" button to automatically populate YouTube videos for all steps
   - **Option 2**: Manually enter a YouTube URL in the "YouTube Video URL" field for each step
5. Save your routine

### Video Display

- When viewing a routine in detail, each step that has a video URL will display the video player
- If no video is available, users can generate an AI video or the "Generate AI video" button will be shown
- Videos are embedded and can be played directly within the app

## Database Schema

### Flashcards Table
```sql
CREATE TABLE public.flashcards (
  id UUID PRIMARY KEY,
  routine_id UUID REFERENCES public.routines(id),
  step_number INTEGER,
  title TEXT,
  description TEXT,
  image_url TEXT,
  video_url TEXT,  -- YouTube or other video URL
  created_at TIMESTAMP
);
```

### Routines Table
```sql
CREATE TABLE public.routines (
  id UUID PRIMARY KEY,
  user_id UUID,
  title TEXT,
  category TEXT,
  icon TEXT,
  description TEXT,
  video_url TEXT,  -- YouTube URL for the entire routine
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

## Video Suggestion System

The video suggestion system uses keyword matching to suggest appropriate videos. The keywords are matched against the step title and description.

### Example Mappings:
- "brush teeth" → Educational animation on proper tooth brushing
- "go to school" → Animation showing a child going to school
- "wash hands" → Hand washing demonstration animation
- "getting dressed" → Animation about putting on clothes

### Customizing Video Suggestions

Video suggestions are defined in `/src/utils/youtubeVideoSuggestions.ts`. To add new video suggestions:

```typescript
{
  keywords: ["your", "keywords", "here"],
  url: "https://www.youtube.com/watch?v=VIDEO_ID",
  title: "Video Title"
}
```

## API Functions

### `suggestYouTubeVideo(title: string, description: string): string | null`
Returns a suggested YouTube URL based on the title and description.

### `autoFillVideoUrls(flashcards: Flashcard[]): Flashcard[]`
Auto-fills video URLs for flashcards that don't already have them.

### `addVideoSuggestionsToSteps(steps: Step[]): Step[]`
Adds suggested video URLs to an array of steps.

## Migration Files

- `20260304000000_ensure_flashcard_video_urls.sql` - Ensures the video_url column exists in flashcards table
- `20260304000001_add_videos_to_default_routines.sql` - Populates default routines with video URLs

## Benefits

1. **Visual Learning**: Children learn better with visual demonstrations
2. **Consistency**: Same video can be used across multiple routines
3. **Engagement**: Videos make learning routines more engaging and fun
4. **Accessibility**: Helps children who struggle with text-based instructions
5. **Custom Content**: Caregivers can add videos that match their specific needs

## Future Enhancements

- Support for custom video uploads
- Video playlists for entire routines
- Multi-language video support
- Video thumbnail previews
- Integration with more video platforms (Vimeo, etc.)
