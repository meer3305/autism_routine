-- Ensure flashcards table has video_url column
-- This is idempotent and safe to run multiple times

DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 
    FROM information_schema.columns 
    WHERE table_schema = 'public' 
    AND table_name = 'flashcards' 
    AND column_name = 'video_url'
  ) THEN
    ALTER TABLE public.flashcards ADD COLUMN video_url TEXT;
  END IF;
END $$;

-- Add a comment to document the purpose
COMMENT ON COLUMN public.flashcards.video_url IS 'YouTube or other video URL for visual demonstration of the step';

-- Create an index for faster queries (optional but recommended)
CREATE INDEX IF NOT EXISTS idx_flashcards_video_url 
ON public.flashcards(video_url) 
WHERE video_url IS NOT NULL;
