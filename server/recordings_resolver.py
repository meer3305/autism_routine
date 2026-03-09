"""
Resolve animation requests from pre-recorded MP4 files in server/recordings.
No moviepy or heavy dependencies - only file matching and copy.
"""
import os
import shutil
import time
import logging

RECORDINGS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "recordings")

# Keyword (in prompt) -> filename in server/recordings. Use exact filenames as in the folder.
PROMPT_TO_VIDEO = {
    # Core AI video steps - exact filenames from recordings folder
    "brushing teeth": "brushing_teeth.mp4",
    "brush teeth": "brushing_teeth.mp4",
    "brush your teeth": "brushing_teeth.mp4",
    "teeth": "brushing_teeth.mp4",
    "brush": "brushing_teeth.mp4",
    
    "get dressed": "get_dressed.mp4",
    "getting dressed": "get_dressed.mp4",
    "put on clothes": "get_dressed.mp4",
    "change clothes": "get_dressed.mp4",
    "dress": "get_dressed.mp4",
    "wear": "get_dressed.mp4",
    
    "eating breakfast": "having_breakfast.mp4",
    "eat breakfast": "having_breakfast.mp4",
    "breakfast": "having_breakfast.mp4",
    "having breakfast": "having_breakfast.mp4",
    
    "eating": "eating.mp4",
    "eat": "eating.mp4",
    "lunch": "eating.mp4",
    "dinner": "eating.mp4",
    
    "night clothes": "night_pajamas.mp4",
    "pajamas": "night_pajamas.mp4",
    "put on pajamas": "night_pajamas.mp4",
    "nightclothes": "night_pajamas.mp4",
    
    "reading a book": "read_book.mp4",
    "read a book": "read_book.mp4",
    "read book": "read_book.mp4",
    "read": "read_book.mp4",
    "book": "read_book.mp4",
    "story": "listen_story.mp4",
    
    "waking up": "wake_up.mp4",
    "wake up": "wake_up.mp4",
    "wake": "wake_up.mp4",
    
    # Additional activities from recordings
    "wash hands": "wash hands.mp4",
    "washing hands": "wash hands.mp4",
    "hand washing": "wash hands.mp4",
    
    "take bath": "take_bath.mp4",
    "taking bath": "taking_bath.mp4",
    "bath": "take_bath.mp4",
    "shower": "take_bath.mp4",
    
    "put on shoes": "put_on_shoes.mp4",
    "wear shoes": "put_on_shoes.mp4",
    "shoes": "put_on_shoes.mp4",
    
    "sit properly": "sit_properly.mp4",
    "sit down": "sit_properly.mp4",
    "sitting": "sit_properly.mp4",
    
    "drink water": "drink_water.mp4",
    "drinking water": "drink_water.mp4",
    "water": "drink_water.mp4",
    
    "wait patiently": "wait_patiently.mp4",
    "waiting": "wait_patiently.mp4",
    "wait": "wait_patiently.mp4",
    
    "play games": "playing_games.mp4",
    "playing games": "playing_games.mp4",
    "games": "playing_games.mp4",
    
    "play with friends": "play_with_friends.mp4",
    "friends": "play_with_friends.mp4",
    
    "take turns": "take_turns.mp4",
    "taking turns": "take_turns.mp4",
    "turns": "take_turns.mp4",
    
    "watch movie": "watching_movie.mp4",
    "watching movie": "watching_movie.mp4",
    "movie": "watching_movie.mp4",
    
    "clean dishes": "clean_dishes.mp4",
    "clean up": "clean_dishes.mp4",
    "washing dishes": "clean_dishes.mp4",
    
    "doctor visit": "doctor_visit.mp4",
    "doctor": "doctor_visit.mp4",
    "clinic": "doctor_visit.mp4",
    
    "dentist": "dentist_appointment.mp4",
    "dentist appointment": "dentist_appointment.mp4",
    
    "shop": "shopping.mp4",
    "shopping": "shopping.mp4",
    "store": "shopping.mp4",
    
    "get cart": "getting_cart.mp4",
    "shopping cart": "getting_cart.mp4",
    "cart": "getting_cart.mp4",
    
    "checkout": "checkout.mp4",
    "pay": "checkout.mp4",
    "check out": "checkout.mp4",
    
    "birthday": "having_cake.mp4",
    "cake": "having_cake.mp4",
    "celebration": "clapping.mp4",
    
    "open gifts": "opening_gifts.mp4",
    "opening gifts": "opening_gifts.mp4",
    "gifts": "opening_gifts.mp4",
    
    "invitation": "invitation.mp4",
    "invite": "invitation.mp4",
    
    "gear up": "gear_up.mp4",
    "get gear": "gear_up.mp4",
    "sports gear": "gear_up.mp4",
    
    "laundry": "doing_laundry.mp4",
    "washing clothes": "washing_clothes.mp4",
    "wash clothes": "washing_clothes.mp4",
    
    "beach": "beach.mp4",
    "go to beach": "beach.mp4",
    
    "camping": "setting_up_camp.mp4",
    "camp": "setting_up_camp.mp4",
    
    "theater": "get_into_theater.mp4",
    "cinema": "get_into_theater.mp4",
    
    "snacks": "get_snacks.mp4",
    "get snacks": "get_snacks.mp4",
    
    "go home": "get_home.mp4",
    "get home": "get_home.mp4",
    "going home": "get_home.mp4",
    
    "bring clothes": "bringing_clothes.mp4",
    "bringing clothes": "bringing_clothes.mp4",
    
    "bbq": "eating_bbq.mp4",
    "barbecue": "eating_bbq.mp4",
    "eating bbq": "eating_bbq.mp4",
    
    "table manners": "table manners1.mp4",
    "manners": "table manners1.mp4",
}


def resolve_recording(prompt: str, out_dir: str, filename_prefix: str = "animation") -> str | None:
    """
    If a matching MP4 exists in server/recordings, copy it to out_dir and return the destination path.
    Otherwise return None (caller can fall back to HF/moviepy).
    """
    if not os.path.isdir(RECORDINGS_DIR):
        os.makedirs(RECORDINGS_DIR, exist_ok=True)
        return None

    prompt_lower = prompt.lower().strip()
    matched_file = None

    # 1) Explicit keyword mapping (longer phrases first)
    for keyword, video_file in sorted(PROMPT_TO_VIDEO.items(), key=lambda x: -len(x[0])):
        if keyword in prompt_lower:
            candidate = os.path.join(RECORDINGS_DIR, video_file)
            if os.path.isfile(candidate):
                matched_file = video_file
                break
    if matched_file:
        src = os.path.join(RECORDINGS_DIR, matched_file)
        ts = int(time.time())
        safe = "".join(c for c in prompt_lower if c.isalnum() or c in ("-", "_"))[:40]
        dest_name = f"{filename_prefix}-{safe}-{ts}.mp4"
        dest_path = os.path.join(out_dir, dest_name)
        shutil.copy2(src, dest_path)
        logging.info("Serving recording: %s -> %s", src, dest_path)
        return dest_path

    # 2) Scan recordings folder: match by filename (e.g. brush_teeth.mp4 <-> "brush teeth")
    try:
        for fname in os.listdir(RECORDINGS_DIR):
            if not fname.lower().endswith(".mp4"):
                continue
            base = fname[:-4].replace("_", " ").replace("-", " ")
            if base in prompt_lower or any(word in prompt_lower for word in base.split() if len(word) > 2):
                src = os.path.join(RECORDINGS_DIR, fname)
                if os.path.isfile(src):
                    ts = int(time.time())
                    safe = "".join(c for c in prompt_lower if c.isalnum() or c in ("-", "_"))[:40]
                    dest_name = f"{filename_prefix}-{safe}-{ts}.mp4"
                    dest_path = os.path.join(out_dir, dest_name)
                    shutil.copy2(src, dest_path)
                    logging.info("Serving recording (scan): %s -> %s", src, dest_path)
                    return dest_path
    except OSError as e:
        logging.warning("Recordings scan failed: %s", e)

    return None
