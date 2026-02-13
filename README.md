# Valentine's 3D Photo Gallery 💕

A magical, interactive 3D website created with love for that special someone. Features a gift unboxing animation, floating 3D photo cards, and romantic interactive elements.

## ✨ Features

- **3D Gift Unboxing Animation** - An interactive gift box that opens with beautiful effects
- **Floating Photo Gallery** - 3D photo cards that float and rotate in space
- **Love Message Editor** - Write and preview heartfelt messages
- **Romantic Background Effects** - Floating hearts, stars, and ambient animations
- **Smooth Transitions** - Beautiful animations powered by Framer Motion
- **3D Graphics** - Built with Three.js and React Three Fiber
- **Responsive Design** - Works beautifully on all devices

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Add Your Photos**
   - Place your girlfriend's photos in the `/public/images/` folder
   - Name them: `photo1.jpg`, `photo2.jpg`, `photo3.jpg`, etc.
   - Recommended size: 400x500px for best results
   - You can add up to 8 photos (or modify the code for more!)

3. **Start the development server**
   ```bash
   npm start
   ```
   or
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:3000`
   - Experience the magic! ✨

## 📁 Project Structure

```
valentine-3d-gallery/
├── public/
│   ├── images/          # Place your photos here!
│   │   ├── photo1.jpg
│   │   ├── photo2.jpg
│   │   └── ...
│   └── heart.svg
├── src/
│   ├── components/
│   │   ├── BackgroundEffects.jsx  # Romantic particles and effects
│   │   ├── GiftBox.jsx            # 3D gift box animation
│   │   ├── LoadingScreen.jsx      # Initial loading screen
│   │   ├── MessageBox.jsx         # Message writing interface
│   │   ├── Navigation.jsx         # Navigation between sections
│   │   └── PhotoGallery.jsx       # 3D photo gallery
│   ├── App.jsx          # Main application
│   ├── index.css        # Global styles
│   └── main.jsx         # Entry point
├── package.json
└── vite.config.js
```

## 🎨 Customization

### Update Photo Captions

Edit the captions in `/src/components/PhotoGallery.jsx`:

```javascript
const photos = [
  {
    path: "/images/photo1.jpg",
    caption: "Your custom caption here",
    // ... other properties
  },
  // ... more photos
]
```

### Change Colors

The main color scheme is in `/src/index.css`. Look for:
- `#ff6b6b` (Red/Pink)
- `#ffa8e4` (Light Pink)
- `#667eea` (Purple)
- `#764ba2` (Dark Purple)

### Add More Photos

In `/src/components/PhotoGallery.jsx`, add more objects to the `photos` array with position and rotation values.

## 📝 How to Use

1. **Gift Section** - Click the 3D gift box to open it
2. **Gallery Section** - Explore the floating 3D photo cards, click them to enlarge
3. **Message Section** - Write your girlfriend's name and a heartfelt message

## 🎁 Tips for Maximum Impact

1. **Use high-quality photos** - Clear, well-lit photos work best
2. **Write meaningful captions** - Personalize each photo's caption
3. **Set the mood** - Present this on a nice screen in a romantic setting
4. **Add music** - Consider playing soft background music when viewing
5. **Customize messages** - Use the message section to write something from your heart

## 🛠️ Technologies Used

- **React** - UI framework
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers for R3F
- **Framer Motion** - Animation library
- **Styled Components** - CSS-in-JS styling
- **Vite** - Build tool and dev server
- **Lucide React** - Beautiful icons

## 📦 Build for Production

To create a production build:

```bash
npm run build
```

The build will be in the `/dist` folder. You can:
- Host it on Netlify, Vercel, or GitHub Pages
- Share it as a local file
- Deploy to any static hosting service

## 💖 Making It Extra Special

- Add a custom domain name with her name
- Include voice messages or video in the message section
- Create a timeline of your relationship
- Add interactive mini-games or quizzes
- Include a "reasons I love you" section

## 🐛 Troubleshooting

**Photos not showing?**
- Ensure photos are in `/public/images/`
- Check the file names match in `PhotoGallery.jsx`
- Try using `.jpg` or `.png` formats

**3D elements not rendering?**
- Check browser console for errors
- Ensure your browser supports WebGL
- Try a different browser (Chrome/Firefox recommended)

**Slow performance?**
- Reduce the number of particles in `BackgroundEffects.jsx`
- Optimize photo file sizes
- Close other browser tabs

## 📄 License

This is a personal project made with love. Feel free to use it for your own romantic gestures! ❤️

## 🙏 Credits

Made with love for someone special 💕

---

**Remember**: The best gift is the thought and love you put into it. This website is just a canvas for your feelings! 

Happy Valentine's Day! 🎉💖✨
