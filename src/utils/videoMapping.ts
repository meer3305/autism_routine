/**
 * Local Video Mapping for Routine Steps
 * 
 * Maps routine step keywords/prompts to MP4 filenames in server/recordings
 * Similar to the Python recordings_resolver.py pattern
 */

// Keyword (in prompt) -> filename in server/recordings
// AI video steps (wake up, brush teeth, get dressed, eat breakfast, read book) should NOT be here
// as they generate videos dynamically
const PROMPT_TO_VIDEO: Record<string, string> = {
  // Hygiene & Self-Care
  "wash hands": "wash_hands.mp4",
  "hand washing": "wash_hands.mp4",
  "clean hands": "wash_hands.mp4",
  "soap": "wash_hands.mp4",

  "bath": "bath_time.mp4",
  "bathing": "bath_time.mp4",
  "shower": "bath_time.mp4",
  "wash body": "bath_time.mp4",
  "wash hair": "bath_time.mp4",

  "get undressed": "undress.mp4",
  "take off clothes": "undress.mp4",
  "remove clothes": "undress.mp4",

  // Bedtime & Clothing
  "pajamas": "pajamas.mp4",
  "pyjamas": "pajamas.mp4",
  "sleepwear": "pajamas.mp4",
  "night clothes": "pajamas.mp4",
  "night cloth": "pajamas.mp4",

  "shoes": "shoes.mp4",
  "put on shoes": "shoes.mp4",
  "wear shoes": "shoes.mp4",

  // School & Education
  "pack backpack": "pack_backpack.mp4",
  "backpack": "pack_backpack.mp4",
  "school bag": "pack_backpack.mp4",

  "homework": "homework.mp4",
  "study": "homework.mp4",
  "studying": "homework.mp4",

  // Meals (non-AI)
  "sit down": "sit_at_table.mp4",
  "sit at table": "sit_at_table.mp4",
  "seat": "sit_at_table.mp4",

  "eat slowly": "eat_slowly.mp4",
  "chew": "eat_slowly.mp4",
  "table manners": "eat_slowly.mp4",

  "drink water": "drink_water.mp4",
  "water": "drink_water.mp4",

  // Medical & Activities
  "doctor": "doctor_visit.mp4",
  "doctor visit": "doctor_visit.mp4",
  "checkup": "doctor_visit.mp4",
  "clinic": "doctor_visit.mp4",
  "hospital": "doctor_visit.mp4",

  "dentist": "dentist.mp4",
  "dental": "dentist.mp4",

  "medicine": "medicine.mp4",
  "medication": "medicine.mp4",
  "take medicine": "medicine.mp4",

  // Play & Activities
  "play games": "play.mp4",
  "playing": "play.mp4",
  "playtime": "play.mp4",
  "playground": "play.mp4",
  "go outside": "play.mp4",

  "exercise": "exercise.mp4",
  "warm up": "exercise.mp4",
  "stretch": "exercise.mp4",

  "movie": "movie_time.mp4",
  "watch movie": "movie_time.mp4",
  "cinema": "movie_time.mp4",

  // Social Skills & Transitions
  "clean up": "clean_up.mp4",
  "clean room": "clean_up.mp4",
  "tidy": "clean_up.mp4",
  "put away": "clean_up.mp4",

  "go to": "travel.mp4",
  "travel": "travel.mp4",
  "car": "travel.mp4",
  "drive": "travel.mp4",

  "share": "social_skills.mp4",
  "sharing": "social_skills.mp4",
  "take turns": "social_skills.mp4",
  "greet": "social_skills.mp4",
  "meet friends": "social_skills.mp4",

  "wait": "waiting.mp4",
  "waiting": "waiting.mp4",
  "patient": "waiting.mp4",

  "watch quietly": "quiet_listening.mp4",
  "be quiet": "quiet_listening.mp4",
  "listen": "quiet_listening.mp4",

  "reward": "celebration.mp4",
  "celebrate": "celebration.mp4",
  "good job": "celebration.mp4",

  "take a break": "break_relax.mp4",
  "relax": "break_relax.mp4",
  "calm": "break_relax.mp4",
  "rest": "break_relax.mp4",

  "emotion": "emotions.mp4",
  "feelings": "emotions.mp4",
  "express feelings": "emotions.mp4",

  "cooperate": "cooperation.mp4",
  "cooperation": "cooperation.mp4",
  "work together": "cooperation.mp4",

  "grocery": "grocery_shopping.mp4",
  "shopping": "grocery_shopping.mp4",
  "store": "grocery_shopping.mp4",

  "birthday": "birthday_party.mp4",
  "party": "birthday_party.mp4",
  "celebration": "birthday_party.mp4",
};

/**
 * Resolve a video file path from a prompt/title
 * Returns the expected filename or null if no mapping exists
 */
export function resolveVideoFile(title: string, description: string = ""): string | null {
  // Skip AI video steps - they don't get local videos
  const aiVideoSteps = ["wake up", "waking up", "brush teeth", "brushing", "get dressed", "dress", "eat breakfast", "breakfast", "read a book", "reading"];
  
  const combinedText = `${title} ${description}`.toLowerCase().trim();
  
  // Check if this is an AI video step
  for (const aiStep of aiVideoSteps) {
    if (combinedText.includes(aiStep)) {
      return null; // AI video steps don't get local videos
    }
  }

  // Try to find a matching video filename
  // Sort by keyword length (longest first) to match more specific keywords first
  const sortedEntries = Object.entries(PROMPT_TO_VIDEO).sort((a, b) => b[0].length - a[0].length);
  
  for (const [keyword, filename] of sortedEntries) {
    if (combinedText.includes(keyword.toLowerCase())) {
      return filename;
    }
  }

  return null;
}

/**
 * Check if video should come from local recordings or be AI-generated
 */
export function isAIVideoStep(title: string, description: string = ""): boolean {
  const aiVideoSteps = ["wake up", "waking up", "brush teeth", "brushing", "get dressed", "dress", "eat breakfast", "breakfast", "read a book", "reading"];
  const combinedText = `${title} ${description}`.toLowerCase();
  
  return aiVideoSteps.some(step => combinedText.includes(step));
}

/**
 * Get the local video URL path for a recording filename
 * @param filename - The MP4 filename from server/recordings
 * @returns The full URL path to fetch the video
 */
export function getVideoUrl(filename: string): string {
  // Assuming the server serves recordings from /api/videos/ or /recordings/
  // Adjust based on your actual server setup
  return `/api/videos/${filename}`;
}

/**
 * Get all available video mappings
 */
export function getAllVideoMappings(): Record<string, string> {
  return { ...PROMPT_TO_VIDEO };
}
