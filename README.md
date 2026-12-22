# Weather widget

A Windows desktop weather widget using Tauri 2, Rust and vanilla HTML/CSS/JavaScript.

## Development

Install Node.js, Rust and the Tauri Windows prerequisites (Microsoft C++ Build Tools and WebView2). From the project folder run:

    npm install
    npm run dev

Pin disables dragging. Press it again to enable dragging. The cloud button closes the widget.

Weather data comes from Open-Meteo for Belgrade. Change the coordinates in src/main.js to use another location. An internet connection is needed for weather updates.

## Sharing on Windows

For a standalone executable run:

    npm run build:portable

The result is src-tauri/target/release/weather-widget.exe. Copy this file to a folder and share it as a ZIP. The recipient needs Microsoft Edge WebView2 Runtime. The executable targets the architecture used for the build.

For an installer run:

    npm run build

Installers are placed in src-tauri/target/release/bundle. Tauri may download packaging tools on the first build. If packaging fails, the portable build above remains an option. Windows may display a warning for an unsigned app.

The window commands live in src-tauri/src/lib.rs and are called from src/main.js.
