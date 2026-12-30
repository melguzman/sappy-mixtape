# Mixtape for the Saps

A sappy, pixel-art desktop mixtape player made with Electron.

## Requirements

- Node.js and npm

## Set up your mixtape

Before running or packaging the app, add your audio files and update the playlist:

1. Put your `.mp3` files in the `audio/` folder.
2. Edit `audio/tracklist.json` and add an entry for each track. Set `file` to the audio file path, and provide its `title` and `artist`:

   ```json
   [
     {
       "file": "./audio/Lush - I Have the Moon.mp3",
       "title": "I Have the Moon",
       "artist": "Lush"
     },
     {
       "file": "./audio/Lush - Sweetness and Light.mp3",
       "title": "Sweetness and Light",
       "artist": "Lush"
     }
   ]
   ```

## Run the app locally

From the project folder, install dependencies and start the app:

```sh
npm install
npm start
```

## Build an installer

After setting up the audio and tracklist, run the build command for your operating system:

```sh
npm run package:mac
npm run package:linux
npm run package:windows
```

The generated files will be outputted in the `installers/` folder:

macOS: `.dmg` for Apple silicon Macs. Open it and drag Sappy Mixtape into Applications.
Linux: `.AppImage` Make the file executable, then run it directly.
Windows: `.exe`
