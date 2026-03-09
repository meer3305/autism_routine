/**
 * YouTube Video Suggestions for Routine Steps (DEPRECATED)
 * 
 * This utility is kept for backward compatibility but is no longer actively used.
 * Instead, use videoMapping.ts which maps routine steps to local MP4 files
 * in the server/recordings folder.
 * 
 * @deprecated Use videoMapping.ts instead
 */

interface VideoSuggestion {
  keywords: string[];
  url: string;
  title: string;
}

// Curated list of educational animation videos for common activities
const VIDEO_SUGGESTIONS: VideoSuggestion[] = [
  // Morning Routine
  {
    keywords: ["wake", "waking up", "get up", "morning"],
    url: "https://www.youtube.com/watch?v=vSi0E9KpIQE",
    title: "Wake Up Morning Routine Animation"
  },
  {
    keywords: ["brush teeth", "brushing teeth", "toothbrush", "dental"],
    url: "https://www.youtube.com/watch?v=wxHSvvpD6Uc",
    title: "Brushing Teeth Animation"
  },
  {
    keywords: ["get dressed", "put on clothes", "clothes", "dressing"],
    url: "https://www.youtube.com/watch?v=DMZy8f5djZY",
    title: "Getting Dressed Animation"
  },
  {
    keywords: ["breakfast", "eat breakfast", "morning meal"],
    url: "https://www.youtube.com/watch?v=j0ydSLVfDsI",
    title: "Eating Breakfast Animation"
  },
  
  // Hygiene
  {
    keywords: ["wash hands", "hand washing", "clean hands", "soap"],
    url: "https://www.youtube.com/watch?v=S9VjeIWLnEg",
    title: "Hand Washing Steps Animation"
  },
  {
    keywords: ["take bath", "bathing", "shower", "wash body"],
    url: "https://www.youtube.com/watch?v=8QlAXUPUJlM",
    title: "Taking a Bath Animation"
  },
  {
    keywords: ["wash face", "face washing", "clean face"],
    url: "https://www.youtube.com/watch?v=Hxn8pDN4tAk",
    title: "Washing Face Animation"
  },
  
  // Bedtime
  {
    keywords: ["bedtime", "sleep", "go to bed", "sleeping"],
    url: "https://www.youtube.com/watch?v=Gu0d6yh5KJY",
    title: "Bedtime Routine Animation"
  },
  {
    keywords: ["pajamas", "pyjamas", "sleepwear", "nightclothes"],
    url: "https://www.youtube.com/watch?v=7yCEP5FWKpE",
    title: "Putting on Pajamas Animation"
  },
  
  // School & Education
  {
    keywords: ["go to school", "school", "going to school", "school bus"],
    url: "https://www.youtube.com/watch?v=0bxdZn6dbj8",
    title: "Going to School Animation"
  },
  {
    keywords: ["pack backpack", "backpack", "school bag"],
    url: "https://www.youtube.com/watch?v=Xv0WuVMOYJs",
    title: "Packing Backpack Animation"
  },
  {
    keywords: ["homework", "study", "studying", "learning"],
    url: "https://www.youtube.com/watch?v=qs0sTe4o4Fc",
    title: "Doing Homework Animation"
  },
  
  // Meals
  {
    keywords: ["lunch", "eat lunch", "lunchtime"],
    url: "https://www.youtube.com/watch?v=qBjLW5_dGAM",
    title: "Eating Lunch Animation"
  },
  {
    keywords: ["dinner", "eat dinner", "evening meal"],
    url: "https://www.youtube.com/watch?v=j0ydSLVfDsI",
    title: "Eating Dinner Animation"
  },
  {
    keywords: ["table manners", "eating properly", "mealtime"],
    url: "https://www.youtube.com/watch?v=TwvSBXLVx3k",
    title: "Table Manners Animation"
  },
  
  // Social Activities
  {
    keywords: ["doctor", "doctor visit", "checkup", "clinic", "hospital"],
    url: "https://www.youtube.com/watch?v=LGBnL3h6xYk",
    title: "Going to the Doctor Animation"
  },
  {
    keywords: ["haircut", "barber", "salon", "cut hair"],
    url: "https://www.youtube.com/watch?v=0-nUFUIT_SM",
    title: "Getting a Haircut Animation"
  },
  {
    keywords: ["grocery", "shopping", "supermarket", "store"],
    url: "https://www.youtube.com/watch?v=R7lQpxmdOSM",
    title: "Grocery Shopping Animation"
  },
  {
    keywords: ["restaurant", "eating out", "cafe"],
    url: "https://www.youtube.com/watch?v=TP6rAwYVMx0",
    title: "Going to Restaurant Animation"
  },
  
  // Activities
  {
    keywords: ["play", "playing", "playtime", "toys"],
    url: "https://www.youtube.com/watch?v=zHvIKRW2s_E",
    title: "Playing Animation"
  },
  {
    keywords: ["exercise", "workout", "physical activity"],
    url: "https://www.youtube.com/watch?v=dhCM0C6GnrY",
    title: "Exercise Animation"
  },
  {
    keywords: ["reading", "read book", "story time"],
    url: "https://www.youtube.com/watch?v=4ygI8Q8bXL8",
    title: "Reading a Book Animation"
  },
  
  // Chores & Responsibilities
  {
    keywords: ["clean room", "tidy up", "organize", "cleaning"],
    url: "https://www.youtube.com/watch?v=5vHGpDzH-6E",
    title: "Cleaning Room Animation"
  },
  {
    keywords: ["put away", "organize toys", "clean up"],
    url: "https://www.youtube.com/watch?v=SKC5Q-2xpkI",
    title: "Putting Things Away Animation"
  },
  
  // Social Skills
  {
    keywords: ["share", "sharing", "taking turns"],
    url: "https://www.youtube.com/watch?v=0tNJ2qsXjWY",
    title: "Sharing and Taking Turns Animation"
  },
  {
    keywords: ["greeting", "hello", "say hi", "meet"],
    url: "https://www.youtube.com/watch?v=mxDIHPOvs8M",
    title: "Greeting Others Animation"
  },
  {
    keywords: ["thank you", "please", "manners", "polite"],
    url: "https://www.youtube.com/watch?v=JM2o5tiTHkU",
    title: "Good Manners Animation"
  },
  
  // Transportation
  {
    keywords: ["bus", "take bus", "bus stop"],
    url: "https://www.youtube.com/watch?v=QBWgJotCzkE",
    title: "Taking the Bus Animation"
  },
  {
    keywords: ["car", "car ride", "driving", "vehicle"],
    url: "https://www.youtube.com/watch?v=6i6vMxxvg-I",
    title: "Car Ride Animation"
  },
  {
    keywords: ["office", "work", "go to office", "workplace"],
    url: "https://www.youtube.com/watch?v=4HWKhzCvPGE",
    title: "Going to Office Animation"
  },
  
  // Special Events
  {
    keywords: ["birthday", "party", "celebration"],
    url: "https://www.youtube.com/watch?v=4jLT7GQYNhI",
    title: "Birthday Party Animation"
  },
  {
    keywords: ["movie", "cinema", "watch movie"],
    url: "https://www.youtube.com/watch?v=XGvQHevsGQM",
    title: "Going to the Movies Animation"
  },
  
  // Emotional Regulation
  {
    keywords: ["calm down", "relax", "feeling calm", "deep breath"],
    url: "https://www.youtube.com/watch?v=RVA2N6tX2cg",
    title: "Calming Down Animation"
  },
  {
    keywords: ["emotion", "feelings", "express feelings"],
    url: "https://www.youtube.com/watch?v=dOkyKyVFnSs",
    title: "Understanding Emotions Animation"
  }
];

/**
 * Suggests a YouTube video URL based on the step title and description
 * @param title - The title of the routine step
 * @param description - The description of the routine step
 * @returns YouTube URL if a match is found, null otherwise
 */
export function suggestYouTubeVideo(title: string, description: string = ""): string | null {
  const searchText = `${title} ${description}`.toLowerCase();
  
  // Find the first matching video suggestion
  const suggestion = VIDEO_SUGGESTIONS.find(video => 
    video.keywords.some(keyword => searchText.includes(keyword.toLowerCase()))
  );
  
  return suggestion ? suggestion.url : null;
}

/**
 * Gets video suggestions for a list of steps
 * @param steps - Array of steps with title and description
 * @returns Array of steps with suggested video URLs
 */
export function addVideoSuggestionsToSteps<T extends { title: string; description: string }>(
  steps: T[]
): Array<T & { suggested_video_url?: string }> {
  return steps.map(step => ({
    ...step,
    suggested_video_url: suggestYouTubeVideo(step.title, step.description) || undefined
  }));
}

/**
 * Auto-fill video URLs for existing flashcards that don't have videos
 * @param flashcards - Array of flashcards
 * @returns Updated flashcards with suggested video URLs where missing
 */
export function autoFillVideoUrls<T extends { title: string; description: string; video_url?: string | null }>(
  flashcards: T[]
): Array<T & { video_url: string | null }> {
  return flashcards.map(card => {
    if (card.video_url) {
      return card as T & { video_url: string | null };
    }
    
    const suggestedUrl = suggestYouTubeVideo(card.title, card.description);
    return {
      ...card,
      video_url: suggestedUrl || null
    };
  });
}

/**
 * Gets all available video suggestions
 * @returns Array of all video suggestions with titles and URLs
 */
export function getAllVideoSuggestions(): VideoSuggestion[] {
  return VIDEO_SUGGESTIONS;
}
