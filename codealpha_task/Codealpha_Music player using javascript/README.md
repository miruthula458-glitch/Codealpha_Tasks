# 🎵 Tamil Music Player

A beautiful and fully functional Tamil Music Player with **20 Tamil Hit Songs** featuring a stunning Teal & Dark Blue gradient theme.

## 🎨 Design Features

- **Teal & Dark Blue Gradient Theme** - Modern and professional color scheme
- **Smooth Gradient Background** - Beautiful dark blue to teal gradient
- **Circular Album Cover** - Rotates smoothly while music plays
- **Animated Progress Bar** - Shimmer effect on progress bar
- **Attractive Hover Effects** - Smooth transitions on all interactive elements
- **Fully Responsive** - Works perfectly on laptops, tablets, and mobile phones
- **Clean UI** - Professional and modern design

## ✨ Functional Features

✅ Play / Pause button
✅ Next / Previous track navigation
✅ Autoplay next song when current ends
✅ Clickable playlist (20 Tamil songs)
✅ Active song highlighted in teal gradient
✅ Seekable progress bar (click to jump)
✅ Volume control slider
✅ Shuffle mode (randomize playback)
✅ Repeat modes (off/all/one)
✅ Current time and total duration display
✅ Total song count display

## 📂 File Structure

```
task 4/
├── index.html
├── style.css
├── script.js
├── songs/          (create this folder)
│   ├── arabic_kuthu.mp3
│   ├── vaathi_coming.mp3
│   ├── rowdy_baby.mp3
│   └── ... (20 songs total)
└── images/         (create this folder)
    ├── arabic_kuthu.jpg
    ├── vaathi_coming.jpg
    ├── rowdy_baby.jpg
    └── ... (20 images total)
```

## 🚀 Setup Instructions

### Step 1: Create Folders
Open Command Prompt in your project directory and run:
```cmd
mkdir songs
mkdir images
```

### Step 2: Add MP3 Files to songs/ folder

Place your Tamil song MP3 files in the `songs/` folder with these exact names:

1. **arabic_kuthu.mp3** - Arabic Kuthu by Anirudh Ravichander
2. **vaathi_coming.mp3** - Vaathi Coming by Anirudh Ravichander
3. **rowdy_baby.mp3** - Rowdy Baby by Dhanush & Dhee
4. **enjoy_enjaami.mp3** - Enjoy Enjaami by Dhee & Arivu
5. **kutty_story.mp3** - Kutty Story by Vijay
6. **megham_karukatha.mp3** - Megham Karukatha by Dhanush
7. **naa_ready.mp3** - Naa Ready by Thalapathy Vijay
8. **hukum.mp3** - Hukum by Jailer
9. **vikram_title.mp3** - Vikram Title Track by Anirudh
10. **mallipoo.mp3** - Mallipoo by Madhushree
11. **thalli_pogathey.mp3** - Thalli Pogathey by Sid Sriram
12. **mental_manadhil.mp3** - Mental Manadhil by A.R. Rahman
13. **kannazhaga.mp3** - Kannazhaga by Dhanush & Shruti Haasan
14. **kolaveri_di.mp3** - Why This Kolaveri Di by Dhanush
15. **munbe_vaa.mp3** - Munbe Vaa by Shreya Ghoshal
16. **vaseegaran.mp3** - Vaseegaran by Bombay Jayashri
17. **nenjukkul_peidhidum.mp3** - Nenjukkul Peidhidum by Hariharan
18. **verithanam.mp3** - Verithanam by Vijay
19. **pathala_pathala.mp3** - Pathala Pathala by Kamal Haasan
20. **soorarai_pottru.mp3** - Soorarai Pottru Theme by G.V. Prakash

### Step 3: Add Album Covers to images/ folder (Optional)

Place album cover images (300x300px recommended) in the `images/` folder with corresponding names:
- arabic_kuthu.jpg
- vaathi_coming.jpg
- rowdy_baby.jpg
- etc.

**Note:** If images are missing, teal-themed placeholder images will be automatically generated.

### Step 4: Open the Player

Simply double-click `index.html` or open it in any modern web browser.

## 🎶 Complete Song List (20 Songs)

1. **Arabic Kuthu** – Anirudh Ravichander
2. **Vaathi Coming** – Anirudh Ravichander
3. **Rowdy Baby** – Dhanush & Dhee
4. **Enjoy Enjaami** – Dhee & Arivu
5. **Kutty Story** – Vijay
6. **Megham Karukatha** – Dhanush
7. **Naa Ready** – Thalapathy Vijay
8. **Hukum** – Jailer
9. **Vikram Title Track** – Anirudh
10. **Mallipoo** – Madhushree
11. **Thalli Pogathey** – Sid Sriram
12. **Mental Manadhil** – A.R. Rahman
13. **Kannazhaga** – Dhanush & Shruti Haasan
14. **Why This Kolaveri Di** – Dhanush
15. **Munbe Vaa** – Shreya Ghoshal
16. **Vaseegaran** – Bombay Jayashri
17. **Nenjukkul Peidhidum** – Hariharan
18. **Verithanam** – Vijay
19. **Pathala Pathala** – Kamal Haasan
20. **Soorarai Pottru Theme** – G.V. Prakash

## 🎮 How to Use

### Basic Controls:
- **Play/Pause**: Click the center play button
- **Next/Previous**: Use arrow buttons on sides
- **Seek**: Click anywhere on the progress bar
- **Volume**: Drag the volume slider

### Advanced Features:
- **Shuffle**: Click shuffle icon (turns green when active)
  - Plays songs in random order
  
- **Repeat**: Click repeat icon (cycles through 3 modes)
  - Mode 1: No repeat (stops at end)
  - Mode 2: Repeat all (loops playlist)
  - Mode 3: Repeat one (loops current song)

- **Playlist**: Click "Show Playlist" button
  - Click any song to play immediately
  - Currently playing song is highlighted in teal

## 🎨 Theme Colors

- **Primary Teal**: #14b8a6
- **Secondary Blue**: #0891b2
- **Dark Blue Background**: #0f2027 to #2c5364 gradient
- **Success Green**: #10b981 (for active shuffle/repeat)

## 🌐 Browser Compatibility

✅ Chrome (Recommended)
✅ Firefox
✅ Safari
✅ Edge
✅ Opera

## 📱 Responsive Design

- **Desktop**: > 1024px (Playlist shown by default)
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px (Optimized controls and layout)

## 💻 Technical Details

- **Pure Vanilla JavaScript** - No frameworks or libraries required
- **Clean Code** - Well-commented and beginner-friendly
- **Minimal Code** - Efficient and optimized
- **CSS Animations** - Smooth transitions and shimmer effects
- **Responsive Layout** - CSS media queries for all screen sizes

## 🔧 Troubleshooting

### Songs Not Playing?
- Ensure MP3 files are in the `songs/` folder
- Check file names match exactly (case-sensitive)
- Verify files are not corrupted
- Try a different browser

### Images Not Showing?
- Check if images are in the `images/` folder
- Teal placeholder images will show if files are missing
- Verify image file extensions (.jpg, .png)

### Player Not Working?
- Clear browser cache (Ctrl + Shift + Delete)
- Try incognito/private mode
- Check browser console for errors (F12)
- Ensure JavaScript is enabled

## 🎯 Key Features Highlight

1. **20 Tamil Hit Songs** - Curated collection
2. **Teal & Dark Blue Theme** - Modern gradient design
3. **Animated Progress Bar** - Shimmer effect
4. **Rotating Album Cover** - Smooth animation while playing
5. **Full Playlist** - All songs visible and clickable
6. **Shuffle & Repeat** - Advanced playback controls
7. **Responsive Design** - Works on all devices
8. **Clean Code** - Easy to understand and modify

## 📝 Customization

### Add More Songs:
Edit `script.js` and add to the `songs` array:
```javascript
{ 
    title: 'Song Name', 
    artist: 'Artist Name', 
    src: 'songs/filename.mp3', 
    cover: 'images/filename.jpg' 
}
```

### Change Theme Colors:
Edit `style.css` and replace:
- `#14b8a6` (teal) with your preferred primary color
- `#0891b2` (blue) with your preferred secondary color
- Adjust gradient values in `linear-gradient()` functions

### Modify Background:
Change the body background gradient in `style.css`:
```css
background: linear-gradient(135deg, #yourColor1, #yourColor2, #yourColor3);
```

## 💡 Tips

- **Audio Quality**: Use high-quality MP3 files (128kbps or higher)
- **Album Covers**: Square images (300x300px or 500x500px) work best
- **File Names**: Must match exactly (case-sensitive on some systems)
- **Autoplay**: Works seamlessly with shuffle and repeat modes
- **Volume**: Settings persist during the session

## 🎧 Enjoy Your Music!

This Tamil Music Player is designed to provide the best listening experience with a beautiful visual design. Perfect for Tamil music lovers!

---

**Made with ❤️ for Tamil Music Fans**
