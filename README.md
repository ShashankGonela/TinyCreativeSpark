# Tiny Creative Spark 🌟

A Chrome extension that sparks your creativity by generating AI-powered poems, riddles, and jokes from any word you provide!

## Features ✨

- **Random Creative Output**: Enter any word and get a randomly chosen creative piece:
  - 📝 **Poems**: 2-line creative poems with options to change mood or expand to 4 lines
  - 🧩 **Riddles**: Brain teasers with answer reveal functionality
  - 😄 **Jokes**: Short, clean jokes with optional explanations

- **Interactive Elements**:
  - Change poem mood (happy, sad, motivational, etc.)
  - Expand poems from 2 to 4 lines
  - Reveal riddle answers with explanations
  - Get joke explanations when you don't get it

- **Beautiful UI**: 
  - Clean, modern design with gradient backgrounds
  - Smooth animations and hover effects
  - Responsive button layout
  - Intuitive user flow

## Prerequisites 📋

Before using this extension, you need to have **Ollama** running locally with the **Phi3:mini** model:

### 1. Install Ollama
- Visit [https://ollama.com](https://ollama.com) and download Ollama for your system
- Install and run Ollama

### 2. Install Phi3:mini Model
```bash
ollama pull phi3:mini
```

### 3. Start Ollama Service
Use the provided batch file for easy startup:
```bash
# Double-click start-ollama.bat or run from terminal:
start-ollama.bat
```
The service will run on `http://localhost:11434` with CORS enabled for browser access.

## Installation 🚀

1. **Download/Clone** this extension to your local machine
2. **Start Ollama** using `start-ollama.bat` (keep it running)
3. **Open Chrome** and navigate to `chrome://extensions/`
4. **Enable Developer Mode** (toggle in the top-right corner)
5. **Click "Load unpacked"** and select the extension folder
6. **Pin the extension** to your toolbar for easy access

## Usage 💡

1. **Make sure Ollama is running** (use `start-ollama.bat`)
2. **Click the extension icon** in your Chrome toolbar
3. **Enter any word** in the input field (e.g., "ocean", "mystery", "coffee")
4. **Click "Generate"** to get a random creative output
5. **Interact with the content**:
   - For poems: Change mood or make it longer
   - For riddles: Reveal the answer
   - For jokes: Get an explanation
6. **Generate again** with the same word or **start fresh** with a new word

## File Structure 📁

```
Tiny Creative Spark/
├── manifest.json          # Extension configuration
├── popup.html             # Main popup interface
├── popup.css              # Styling and animations
├── popup.js               # Core functionality and API calls
├── start-ollama.bat       # Easy Ollama startup script
├── icons/                 # Extension icons (16, 32, 48, 128px)
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md              # This file
```

## Quick Start 🏃‍♂️

1. **Run the batch file**: Double-click `start-ollama.bat` (keep the window open)
2. **Load the extension**: Follow installation steps above
3. **Start creating**: Enter a word and click Generate!

## Customization 🎨

You can customize the extension by modifying:

- **Content Types**: Add more creative formats in `popup.js`
- **Styling**: Modify colors, fonts, and animations in `popup.css`
- **Prompts**: Adjust AI prompts for different creative styles
- **Model**: Change to a different Ollama model (modify the model name in `popup.js`)
- **Ollama Settings**: Edit `start-ollama.bat` to change port or CORS settings

## Technical Details 🔧

- **Manifest Version**: 3 (latest Chrome extension standard)
- **AI Model**: Phi3:mini via Ollama API
- **API Endpoint**: `http://localhost:11434/api/generate`
- **Permissions**: activeTab, localhost access
- **Framework**: Vanilla JavaScript (no dependencies)
- **Styling**: CSS3 with gradients and animations

## Privacy & Security 🔐

- **Local Processing**: All AI generation happens locally via Ollama
- **No Data Collection**: No user data is sent to external servers
- **Minimal Permissions**: Only requires active tab and localhost access
- **Open Source**: All code is visible and auditable

## Contributing 🤝

Feel free to:
- Report bugs or suggest features
- Submit pull requests for improvements
- Share creative prompt ideas
- Contribute additional content types

## License 📄

This project is open source and available under the [MIT License](LICENSE).

---

**Happy Creating!** ✨ 

Made with ❤️ for sparking creativity one word at a time.