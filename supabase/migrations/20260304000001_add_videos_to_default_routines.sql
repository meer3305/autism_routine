-- Add YouTube video URLs to default routine flashcards
-- This migration updates the flashcards in default_routines to include educational YouTube video links

-- Update Morning Routine
UPDATE public.default_routines 
SET flashcards = '[
  {"title": "Wake Up", "description": "Open your eyes and sit up in bed", "video_url": "https://www.youtube.com/watch?v=vSi0E9KpIQE"},
  {"title": "Use the Bathroom", "description": "Go to the toilet and wash your hands", "video_url": "https://www.youtube.com/watch?v=S9VjeIWLnEg"},
  {"title": "Brush Teeth", "description": "Brush your teeth for 2 minutes", "video_url": "https://www.youtube.com/watch?v=wxHSvvpD6Uc"},
  {"title": "Get Dressed", "description": "Put on your clothes for the day", "video_url": "https://www.youtube.com/watch?v=DMZy8f5djZY"},
  {"title": "Eat Breakfast", "description": "Have a healthy breakfast", "video_url": "https://www.youtube.com/watch?v=j0ydSLVfDsI"}
]'::jsonb
WHERE title = 'Morning Routine';

-- Update Bedtime Routine
UPDATE public.default_routines 
SET flashcards = '[
  {"title": "Put on Pajamas", "description": "Change into comfortable sleepwear", "video_url": "https://www.youtube.com/watch?v=7yCEP5FWKpE"},
  {"title": "Brush Teeth", "description": "Clean your teeth before bed", "video_url": "https://www.youtube.com/watch?v=wxHSvvpD6Uc"},
  {"title": "Read a Story", "description": "Enjoy a bedtime story", "video_url": "https://www.youtube.com/watch?v=4ygI8Q8bXL8"},
  {"title": "Lights Out", "description": "Turn off the lights and go to sleep", "video_url": "https://www.youtube.com/watch?v=Gu0d6yh5KJY"}
]'::jsonb
WHERE title = 'Bedtime Routine';

-- Update Hand Washing
UPDATE public.default_routines 
SET flashcards = '[
  {"title": "Turn on Water", "description": "Turn on the tap with warm water", "video_url": "https://www.youtube.com/watch?v=S9VjeIWLnEg"},
  {"title": "Apply Soap", "description": "Put soap on your hands", "video_url": "https://www.youtube.com/watch?v=S9VjeIWLnEg"},
  {"title": "Scrub", "description": "Rub your hands together for 20 seconds", "video_url": "https://www.youtube.com/watch?v=S9VjeIWLnEg"},
  {"title": "Rinse", "description": "Wash all the soap off with water", "video_url": "https://www.youtube.com/watch?v=S9VjeIWLnEg"},
  {"title": "Dry", "description": "Dry your hands with a towel", "video_url": "https://www.youtube.com/watch?v=S9VjeIWLnEg"}
]'::jsonb
WHERE title = 'Hand Washing';

-- Update Going to School
UPDATE public.default_routines 
SET flashcards = '[
  {"title": "Pack Backpack", "description": "Put books and supplies in your bag", "video_url": "https://www.youtube.com/watch?v=Xv0WuVMOYJs"},
  {"title": "Put on Shoes", "description": "Wear comfortable shoes", "video_url": "https://www.youtube.com/watch?v=DMZy8f5djZY"},
  {"title": "Say Goodbye", "description": "Hug your family goodbye", "video_url": "https://www.youtube.com/watch?v=mxDIHPOvs8M"},
  {"title": "Walk to Bus", "description": "Go to the bus stop or car", "video_url": "https://www.youtube.com/watch?v=QBWgJotCzkE"},
  {"title": "Enter School", "description": "Walk into your classroom", "video_url": "https://www.youtube.com/watch?v=0bxdZn6dbj8"}
]'::jsonb
WHERE title = 'Going to School';

-- Update Meal Time
UPDATE public.default_routines 
SET flashcards = '[
  {"title": "Wash Hands", "description": "Clean your hands before eating", "video_url": "https://www.youtube.com/watch?v=S9VjeIWLnEg"},
  {"title": "Sit at Table", "description": "Take your seat at the dining table", "video_url": "https://www.youtube.com/watch?v=TwvSBXLVx3k"},
  {"title": "Wait for Food", "description": "Stay seated while food is served", "video_url": "https://www.youtube.com/watch?v=TwvSBXLVx3k"},
  {"title": "Eat Slowly", "description": "Take small bites and chew well", "video_url": "https://www.youtube.com/watch?v=TwvSBXLVx3k"},
  {"title": "Clean Up", "description": "Put your dishes in the sink", "video_url": "https://www.youtube.com/watch?v=5vHGpDzH-6E"}
]'::jsonb
WHERE title = 'Meal Time';

-- Update Getting a Haircut
UPDATE public.default_routines 
SET flashcards = '[
  {"title": "Enter Salon", "description": "Walk into the hair salon", "video_url": "https://www.youtube.com/watch?v=0-nUFUIT_SM"},
  {"title": "Sit in Chair", "description": "Sit still in the special chair", "video_url": "https://www.youtube.com/watch?v=0-nUFUIT_SM"},
  {"title": "Wear Cape", "description": "Let them put a cape around you", "video_url": "https://www.youtube.com/watch?v=0-nUFUIT_SM"},
  {"title": "Haircut Time", "description": "Stay calm while hair is cut", "video_url": "https://www.youtube.com/watch?v=0-nUFUIT_SM"},
  {"title": "Look in Mirror", "description": "See your new haircut and say thank you", "video_url": "https://www.youtube.com/watch?v=0-nUFUIT_SM"}
]'::jsonb
WHERE title = 'Getting a Haircut';
