# Zenithal Profile Page

A custom guns.lol style profile page with pink/magenta theme, animated background, target cursor, and music integration.

## Features

- 🎯 Custom target crosshair cursor
- 💕 Pink/magenta theme (#ff1b6b)
- 🎵 Background music with splash screen
- ✨ Animated particle background
- 🖼️ Avatar image support with animated ring
- 📱 Fully responsive design
- 📋 Copy-to-clipboard functionality
- 🔗 Social media links (YouTube, Roblox, Discord, Spotify, Email)
- 🎬 Currently watching tracker

## Setup Instructions

### 1. Add Your Avatar Image
- Name your avatar image `avatar.jpg` and place it in the same folder as the HTML file
- Supported formats: JPG, PNG, GIF, WebP
- Recommended size: 200x200 pixels or larger (square)
- If no image is provided, it will fallback to showing the letter "Z"

### 2. Add Background Music
- Name your music file `music.mp3` and place it in the same folder
- The music will auto-play when user clicks "click to enter..."
- User can toggle music on/off using the button in bottom right corner

### 3. Customize Content
Edit `index.html` to update:
- Name: `Zenithal/Zen` (line 49)
- Bio: `Chilling | Love in Elly` (line 50)
- Location: `London` (line 56)
- Discord username: `zenithal_might` (line 66)
- Email: `Zenithal030@gmail.com` (line 78)
- Currently Watching: `The Boondocks` (line 101)
- Episode info: `Episode 10 Season 3` (line 102)
- Social links (lines 109-162)

### 4. Deploy to Netlify

**Option A: Drag & Drop**
1. Go to https://app.netlify.com/drop
2. Drag all files (index.html, style.css, script.js, avatar.jpg, music.mp3) into the drop zone
3. Done! Your site is live

**Option B: GitHub + Netlify**
1. Create a new GitHub repository
2. Upload all files to the repository
3. Go to https://app.netlify.com
4. Click "Add new site" → "Import an existing project"
5. Connect your GitHub account and select your repository
6. Click "Deploy site"

## File Structure

```
zenithal-profile/
├── index.html       # Main HTML file
├── style.css        # Pink/magenta themed styles
├── script.js        # Animations and interactions
├── avatar.jpg       # Your avatar image (add this)
├── music.mp3        # Background music (add this)
└── README.md        # This file
```

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support  
- Safari: ✅ Full support
- Mobile browsers: ✅ Responsive design

## Credits

Created by Memory (kuq3)
For: Zenithal/Zen
Theme: Pink/Magenta (#ff1b6b)
Style: guns.lol inspired

## Support

If you need any customizations or have questions, feel free to ask!
