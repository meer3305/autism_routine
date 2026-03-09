# Video System - Testing & Troubleshooting Guide

## ✅ What Was Fixed

1. **Updated `recordings_resolver.py`** with all actual video filenames from your `server/recordings/` folder
2. **Added `/api/generate-animation` endpoint** to match frontend expectations
3. **Added `/recordings` static endpoint** to serve videos directly
4. **Added `/api/list-recordings` endpoint** for debugging

## 🎬 Your Available Videos

Your `server/recordings/` folder contains **42 videos**:
- wake_up.mp4
- brushing_teeth.mp4
- get_dressed.mp4
- having_breakfast.mp4
- night_pajamas.mp4
- read_book.mp4
- wash hands.mp4
- take_bath.mp4 / taking_bath.mp4
- put_on_shoes.mp4
- sit_properly.mp4
- drink_water.mp4
- wait_patiently.mp4
- playing_games.mp4
- play_with_friends.mp4
- take_turns.mp4
- watching_movie.mp4
- And 26 more...

## 🚀 How to Test

### 1. Start the Backend Server
```bash
cd server
python main.py
# Should see: "Application startup complete"
# Server runs on http://127.0.0.1:8001
```

### 2. Start the Frontend
```bash
# In another terminal
npm run dev
# Runs on http://localhost:8080
```

### 3. Test a Video
1. Open the app at http://localhost:8080
2. Go to any routine (Morning, Bedtime, etc.)
3. Click on a step (e.g., "Wake Up", "Brush Teeth")
4. Click "Generate AI video" button
5. Video should appear and play!

## 🔍 Debugging

### Check if Videos are Accessible
Open in browser:
```
http://127.0.0.1:8001/api/list-recordings
```
Should show all 42 videos.

### Test Direct Video Access
```
http://127.0.0.1:8001/recordings/wake_up.mp4
```
Should play the video directly.

### Test Generate Animation API
```bash
curl -X POST "http://127.0.0.1:8001/api/generate-animation?prompt=wake%20up"
```
Should return:
```json
{
  "video_path": "http://127.0.0.1:8001/videos/animation-wakeup-1234567890.mp4"
}
```

### Check Server Logs
The server logs will show:
```
INFO - Serving recording: .../recordings/wake_up.mp4 -> .../videos/animation-wakeup-1234567890.mp4
```

## 🛠️ Common Issues & Solutions

### Issue: "Generate AI video" button does nothing
**Solution:** 
- Check browser console for errors (F12)
- Ensure backend is running on port 8001
- Check that VITE_BACKEND_URL is set correctly

### Issue: "No video found for this step"
**Solution:**
- Check the step title/description matches keywords in `recordings_resolver.py`
- Try simplifying the prompt (e.g., "wake up" instead of "waking up in the morning")
- Check `/api/list-recordings` to see available videos

### Issue: Video player shows but video doesn't play
**Solution:**
- Check if video file exists in `server/recordings/`
- Verify MP4 format is compatible
- Check browser console for CORS errors
- Try accessing video directly: `http://127.0.0.1:8001/recordings/[filename]`

### Issue: 404 error when clicking "Generate AI video"
**Solution:**
- Backend not running - Start with `python main.py`
- Wrong port - Check vite.config.ts proxy points to 8001
- Check .env.local has correct VITE_BACKEND_URL (if set)

## 📝 How the System Works

```
User clicks "Generate AI video"
        ↓
Frontend calls: /api/generate-animation?prompt=wake up
        ↓
Vite proxy forwards to: http://127.0.0.1:8001/api/generate-animation
        ↓
Backend searches recordings_resolver.py for "wake up"
        ↓
Finds match: wake_up.mp4
        ↓
Copies to videos/ folder with timestamp
        ↓
Returns URL: /videos/animation-wakeup-1234567890.mp4
        ↓
Frontend displays video in <video> player
        ↓
User watches video! 🎉
```

## 🔑 Key Files

| File | Purpose |
|------|---------|
| `server/main.py` | Backend API server |
| `server/recordings_resolver.py` | Maps prompts to video files |
| `server/recordings/` | Your MP4 video files |
| `server/videos/` | Temporary folder where videos are copied |
| `vite.config.ts` | Proxy config (routes /api to backend) |
| `src/integrations/ai/video.ts` | Frontend API client |

## 📊 Testing Different Steps

Try these prompts with the "Generate AI video" button:

| Step | Should Load |
|------|-------------|
| Wake Up | wake_up.mp4 |
| Brush Teeth | brushing_teeth.mp4 |
| Get Dressed | get_dressed.mp4 |
| Eat Breakfast | having_breakfast.mp4 |
| Read a Book | read_book.mp4 |
| Put on Pajamas | night_pajamas.mp4 |
| Wash Hands | wash hands.mp4 |
| Take a Bath | take_bath.mp4 |
| Put on Shoes | put_on_shoes.mp4 |
| Drink Water | drink_water.mp4 |
| Play Games | playing_games.mp4 |
| Watch Movie | watching_movie.mp4 |
| Doctor Visit | doctor_visit.mp4 |
| Go Shopping | shopping.mp4 |

## ✅ Verification Checklist

- [ ] Backend running (http://127.0.0.1:8001)
- [ ] Frontend running (http://localhost:8080)
- [ ] `/api/list-recordings` shows 42 videos
- [ ] Can access `/recordings/wake_up.mp4` directly
- [ ] "Generate AI video" returns a video URL
- [ ] Video plays in the app
- [ ] No CORS errors in console
- [ ] Server logs show "Serving recording: ..."

## 🎯 Quick Test Command

Run this from your terminal to test the API:
```bash
# Windows PowerShell
Invoke-RestMethod -Method POST -Uri "http://127.0.0.1:8001/api/generate-animation?prompt=wake%20up"

# Or use curl
curl -X POST "http://127.0.0.1:8001/api/generate-animation?prompt=wake%20up"
```

Should return JSON with `video_path` field.

---

## 🚀 Everything Should Work Now!

The system is configured to:
1. ✅ Map all your 42 video files
2. ✅ Serve them via backend API
3. ✅ Display them when "Generate AI video" is clicked
4. ✅ Work with all routine steps

If you still have issues, check the server logs and browser console for specific error messages!
