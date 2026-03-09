# Quick Start: Adding Videos to Your Routines

## 5-Minute Setup

### 1. Add Your MP4 Files
Place video files in: `server/recordings/`

Example:
```
server/recordings/
├── wash_hands.mp4
├── bath_time.mp4
├── pajamas.mp4
└── doctor_visit.mp4
```

### 2. Use the App
- Create or edit a routine
- Click "Auto-fill Videos" button
- Videos automatically map to steps!
- Or manually enter filename in video field

### 3. View Videos
- Go to routine detail page
- Press "Practice" or "Test"
- Videos play inline with controls
- AI video steps show "Generate AI video" button

---

## Video Filename Reference

**Hygiene:**
- `wash_hands.mp4` - Hand washing
- `bath_time.mp4` - Bath/shower
- `undress.mp4` - Getting undressed

**Clothes:**
- `pajamas.mp4` - Put on pajamas
- `shoes.mp4` - Put on shoes

**School:**
- `pack_backpack.mp4` - Pack bag
- `homework.mp4` - Do homework

**Meals:**
- `sit_at_table.mp4` - Sit for meal  
- `eat_slowly.mp4` - Eat properly
- `drink_water.mp4` - Drink water

**Medical:**
- `doctor_visit.mp4` - Doctor visit
- `dentist.mp4` - Dentist visit
- `medicine.mp4` - Take medicine

**Play:**
- `play.mp4` - Playing/outdoor
- `exercise.mp4` - Exercise/stretch
- `movie_time.mp4` - Movie/entertainment

**Social:**
- `social_skills.mp4` - Sharing, greeting
- `clean_up.mp4` - Cleaning up
- `travel.mp4` - Travel/car
- `waiting.mp4` - Waiting patiently
- `celebration.mp4` - Rewards/celebration
- `break_relax.mp4` - Rest/relax
- `emotions.mp4` - Understanding feelings
- `cooperation.mp4` - Working together
- `quiet_listening.mp4` - Quiet/listening
- `grocery_shopping.mp4` - Shopping
- `birthday_party.mp4` - Birthday party

---

## How Steps Are Matched

**AI Videos (No Video File Needed):**
- ✓ Wake up
- ✓ Brush teeth  
- ✓ Get dressed
- ✓ Eat breakfast
- ✓ Read a book

**All Other Steps:**
- Need MP4 in `server/recordings/`
- Matched by keyword
- Case-insensitive matching
- Partial string matching

---

## Tips

1. **Use meaningful filenames** - `wash_hands.mp4` not `video1.mp4`
2. **Lowercase with underscores** - `my_video.mp4` not `My-Video.mp4`
3. **Test your video** - Play it directly first before adding
4. **Check the logs** - Browser console shows mapping results
5. **Manual override** - You can always type filename directly

---

## File Locations

```
d:\PROJECTS\routinefinal\
├── server/
│   └── recordings/          ← Add MP4 files here
├── src/
│   └── utils/
│       ├── videoMapping.ts  ← Keyword mappings  
│       └── bulkVideoUpdate.ts ← Bulk update tool
├── src/pages/
│   ├── CreateRoutine.tsx    ← Create/edit routines
│   ├── RoutineDetail.tsx    ← View with videos
│   └── Child.tsx            ← Child view
└── LOCAL_VIDEO_SYSTEM_GUIDE.md ← Full guide
```

---

## Troubleshooting

**Video not showing?**
- File in `server/recordings/`? ✓
- Filename matches mapping? ✓
- Browser console errors? → Check CORS
- Try manual filename entry

**Wrong video assigned?**
- Edit the mapping in `src/utils/videoMapping.ts`
- Longer keywords match first
- Manually type filename to override

**Need different video?**
- Create new MP4 with appropriate name
- Or manually type filename in video field
- Update mapping if adding new step type

---

## Done! 🎉

Your app now uses local videos instead of YouTube. Just add MP4 files to `server/recordings/` and they'll automatically appear in your routines!
