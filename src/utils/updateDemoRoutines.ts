/**
 * Update Existing Demo Routines with Local Video File Mappings
 * 
 * This script updates existing demo routines in localStorage with local video file names.
 * Run this in the browser console to update your existing routines.
 * 
 * Usage:
 * 1. Open browser console (F12)
 * 2. Paste this entire script
 * 3. Call: updateDemoRoutinesWithVideos()
 */

import { resolveVideoFile, isAIVideoStep } from "./videoMapping";

export function updateDemoRoutinesWithVideos(): void {
  const STORAGE_KEY = "rb_demo_data";
  
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      console.log("No demo data found in localStorage");
      return;
    }

    const data = JSON.parse(raw);
    
    if (!data.flashcards || !Array.isArray(data.flashcards)) {
      console.log("No flashcards found in demo data");
      return;
    }

    let updatedCount = 0;
    
    // Update each flashcard with a suggested video file mapping if it doesn't have one
    data.flashcards = data.flashcards.map((flashcard: any) => {
      // Skip AI video steps
      if (isAIVideoStep(flashcard.title, flashcard.description)) {
        console.log(`⊘ Skipping AI video step: "${flashcard.title}"`);
        return flashcard;
      }
      
      if (!flashcard.video_url) {
        const suggestedFile = resolveVideoFile(flashcard.title, flashcard.description);
        if (suggestedFile) {
          updatedCount++;
          console.log(`✓ Updated "${flashcard.title}" with video file: ${suggestedFile}`);
          return { ...flashcard, video_url: suggestedFile };
        }
      }
      return flashcard;
    });

    // Save updated data back to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    
    console.log(`\n✅ Successfully updated ${updatedCount} flashcard(s) with local video file mappings!`);
    console.log("Refresh the page to see the changes.");
    
  } catch (error) {
    console.error("Error updating demo routines:", error);
  }
}

/**
 * Clear all demo data (use with caution!)
 * This will remove all locally stored routines and flashcards
 */
export function clearDemoData(): void {
  const STORAGE_KEY = "rb_demo_data";
  localStorage.removeItem(STORAGE_KEY);
  console.log("✅ Demo data cleared. Refresh the page to see default routines.");
}

/**
 * View current demo data statistics
 */
export function viewDemoDataStats(): void {
  const STORAGE_KEY = "rb_demo_data";
  
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      console.log("No demo data found");
      return;
    }

    const data = JSON.parse(raw);
    
    const totalRoutines = data.routines?.length || 0;
    const totalFlashcards = data.flashcards?.length || 0;
    const flashcardsWithVideos = data.flashcards?.filter((f: any) => f.video_url).length || 0;
    const flashcardsWithoutVideos = totalFlashcards - flashcardsWithVideos;
    
    console.log("\n📊 Demo Data Statistics:");
    console.log(`Total Routines: ${totalRoutines}`);
    console.log(`Total Flashcards: ${totalFlashcards}`);
    console.log(`Flashcards with videos: ${flashcardsWithVideos}`);
    console.log(`Flashcards without videos: ${flashcardsWithoutVideos}`);
    
    if (flashcardsWithoutVideos > 0) {
      console.log("\n💡 Run updateDemoRoutinesWithVideos() to add local video file mappings to flashcards without videos");
      console.log("📁 Add MP4 files to server/recordings/ for the system to map automatically");
    }
    
  } catch (error) {
    console.error("Error reading demo data:", error);
  }
}

// Auto-run in browser console example:
// To use these functions, open browser console and type:
//
// viewDemoDataStats()              - See current statistics
// updateDemoRoutinesWithVideos()   - Update flashcards with local video file mappings
// clearDemoData()                  - Clear all demo data (caution!)
//

console.log(`
📹 Demo Routine Video System Loaded!

Available commands:
  viewDemoDataStats()              - View statistics about your demo data
  updateDemoRoutinesWithVideos()   - Add local video file mappings to your existing flashcards
  clearDemoData()                  - Clear all demo data and start fresh

Note: Add MP4 files to server/recordings/ folder
      System will automatically map them to routine steps

Example:
  viewDemoDataStats();
  updateDemoRoutinesWithVideos();
`);
