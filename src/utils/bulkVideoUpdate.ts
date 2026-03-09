/**
 * Bulk Video Mapping Utility
 * 
 * This utility helps update existing flashcards with local recorded video file mappings.
 * Run this script in the browser console or as a one-time migration to update all existing flashcards.
 * 
 * Usage:
 * 1. Import this file in your application
 * 2. Call bulkUpdateFlashcardVideos() to update all flashcards without videos
 * 3. Or call updateRoutineFlashcardVideos(routineId) to update a specific routine
 */

import { supabase } from "@/integrations/supabase/client";
import { resolveVideoFile, isAIVideoStep } from "./videoMapping";

interface Flashcard {
  id: string;
  title: string;
  description: string;
  video_url: string | null;
}

/**
 * Updates all flashcards that don't have video URLs with local video file mappings
 * @returns Object with success count and error count
 */
export async function bulkUpdateFlashcardVideos(): Promise<{
  success: number;
  errors: number;
  skipped: number;
}> {
  let successCount = 0;
  let errorCount = 0;
  let skippedCount = 0;

  try {
    // Fetch all flashcards without video URLs
    const { data: flashcards, error } = await supabase
      .from("flashcards")
      .select("id, title, description, video_url")
      .is("video_url", null);

    if (error) {
      console.error("Error fetching flashcards:", error);
      return { success: 0, errors: 1, skipped: 0 };
    }

    if (!flashcards || flashcards.length === 0) {
      console.log("No flashcards found without video URLs");
      return { success: 0, errors: 0, skipped: 0 };
    }

    console.log(`Found ${flashcards.length} flashcards without video URLs`);

    // Process each flashcard
    for (const flashcard of flashcards) {
      // Skip AI video steps - they'll be generated dynamically
      if (isAIVideoStep(flashcard.title, flashcard.description)) {
        console.log(`Skipping AI video step: ${flashcard.title}`);
        skippedCount++;
        continue;
      }

      const suggestedFile = resolveVideoFile(flashcard.title, flashcard.description);

      if (!suggestedFile) {
        console.log(`No local video file mapping found for: ${flashcard.title}`);
        skippedCount++;
        continue;
      }

      // Update the flashcard with the suggested video file mapping
      const { error: updateError } = await supabase
        .from("flashcards")
        .update({ video_url: suggestedFile })
        .eq("id", flashcard.id);

      if (updateError) {
        console.error(`Error updating flashcard ${flashcard.id}:`, updateError);
        errorCount++;
      } else {
        console.log(`✓ Updated "${flashcard.title}" with video file: ${suggestedFile}`);
        successCount++;
      }
    }

    console.log(`\n=== Update Complete ===`);
    console.log(`Successfully updated: ${successCount}`);
    console.log(`Errors: ${errorCount}`);
    console.log(`Skipped (no mapping or AI step): ${skippedCount}`);

    return { success: successCount, errors: errorCount, skipped: skippedCount };
  } catch (error) {
    console.error("Unexpected error:", error);
    return { success: successCount, errors: errorCount + 1, skipped: skippedCount };
  }
}

/**
 * Updates flashcards for a specific routine with local video file mappings
 * @param routineId - The UUID of the routine
 * @returns Object with success count and error count
 */
export async function updateRoutineFlashcardVideos(routineId: string): Promise<{
  success: number;
  errors: number;
  skipped: number;
}> {
  let successCount = 0;
  let errorCount = 0;
  let skippedCount = 0;

  try {
    // Fetch flashcards for the specific routine
    const { data: flashcards, error } = await supabase
      .from("flashcards")
      .select("id, title, description, video_url")
      .eq("routine_id", routineId)
      .is("video_url", null);

    if (error) {
      console.error("Error fetching flashcards:", error);
      return { success: 0, errors: 1, skipped: 0 };
    }

    if (!flashcards || flashcards.length === 0) {
      console.log("No flashcards found without video URLs for this routine");
      return { success: 0, errors: 0, skipped: 0 };
    }

    console.log(`Found ${flashcards.length} flashcards without video URLs`);

    // Process each flashcard
    for (const flashcard of flashcards) {
      // Skip AI video steps - they'll be generated dynamically
      if (isAIVideoStep(flashcard.title, flashcard.description)) {
        console.log(`Skipping AI video step: ${flashcard.title}`);
        skippedCount++;
        continue;
      }

      const suggestedFile = resolveVideoFile(flashcard.title, flashcard.description);

      if (!suggestedFile) {
        console.log(`No local video file mapping found for: ${flashcard.title}`);
        skippedCount++;
        continue;
      }

      // Update the flashcard with the suggested video file mapping
      const { error: updateError } = await supabase
        .from("flashcards")
        .update({ video_url: suggestedFile })
        .eq("id", flashcard.id);

      if (updateError) {
        console.error(`Error updating flashcard ${flashcard.id}:`, updateError);
        errorCount++;
      } else {
        console.log(`✓ Updated "${flashcard.title}" with video file: ${suggestedFile}`);
        successCount++;
      }
    }

    console.log(`\n=== Update Complete ===`);
    console.log(`Successfully updated: ${successCount}`);
    console.log(`Errors: ${errorCount}`);
    console.log(`Skipped (no mapping or AI step): ${skippedCount}`);

    return { success: successCount, errors: errorCount, skipped: skippedCount };
  } catch (error) {
    console.error("Unexpected error:", error);
    return { success: successCount, errors: errorCount + 1, skipped: skippedCount };
  }
}

/**
 * Updates a specific flashcard with a custom video file or URL
 * @param flashcardId - The UUID of the flashcard
 * @param videoFile - The video file name or URL
 * @returns Boolean indicating success or failure
 */
export async function updateFlashcardVideo(
  flashcardId: string,
  videoFile: string
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from("flashcards")
      .update({ video_url: videoFile })
      .eq("id", flashcardId);

    if (error) {
      console.error(`Error updating flashcard ${flashcardId}:`, error);
      return false;
    }

    console.log(`✓ Successfully updated flashcard ${flashcardId}`);
    return true;
  } catch (error) {
    console.error("Unexpected error:", error);
    return false;
  }
}

/**
 * Gets statistics about video URL coverage
 * @returns Statistics object
 */
export async function getVideoUrlStats(): Promise<{
  total: number;
  withVideos: number;
  withoutVideos: number;
  coverage: number;
}> {
  try {
    // Get total count
    const { count: total, error: totalError } = await supabase
      .from("flashcards")
      .select("*", { count: "exact", head: true });

    if (totalError) throw totalError;

    // Get count with videos
    const { count: withVideos, error: withError } = await supabase
      .from("flashcards")
      .select("*", { count: "exact", head: true })
      .not("video_url", "is", null);

    if (withError) throw withError;

    const totalCount = total || 0;
    const withVideosCount = withVideos || 0;
    const withoutVideosCount = totalCount - withVideosCount;
    const coverage = totalCount > 0 ? (withVideosCount / totalCount) * 100 : 0;

    return {
      total: totalCount,
      withVideos: withVideosCount,
      withoutVideos: withoutVideosCount,
      coverage: Math.round(coverage * 100) / 100,
    };
  } catch (error) {
    console.error("Error getting stats:", error);
    return { total: 0, withVideos: 0, withoutVideos: 0, coverage: 0 };
  }
}

// Example usage in browser console:
// import { bulkUpdateFlashcardVideos, getVideoUrlStats } from './utils/bulkVideoUpdate';
//
// // Get statistics
// getVideoUrlStats().then(stats => console.log(stats));
//
// // Update all flashcards with local video file mappings
// bulkUpdateFlashcardVideos().then(result => console.log(result));
//
// // Update specific routine with local video file mappings
// updateRoutineFlashcardVideos('routine-uuid-here').then(result => console.log(result));
//
// Note: Add MP4 files to server/recordings/ and they'll be automatically mapped
