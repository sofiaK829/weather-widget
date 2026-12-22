# Weather Widget

A lightweight Windows desktop weather widget built with Tauri 2, Rust, and vanilla HTML, CSS, and JavaScript. The application runs as a frameless desktop widget that automatically detects the user's location and updates its visual appearance based on local time and weather conditions.

## Tech Stack and Architecture

- **Tauri 2 (Rust):** Provides the native Windows window management, system-level commands, and lightweight WebView2 rendering container.
- **Vanilla HTML5 / CSS3 / JavaScript (ES6+):** Handles the user interface, DOM updates, theme switching, and asynchronous API requests without external frontend frameworks.
- **Open-Meteo API:** Supplies real-time meteorological data (temperature, relative humidity, wind speed, and precipitation) with automatic timezone adjustment.
- **GeoJS API:** Resolves the user's approximate latitude and longitude via IP address on startup, removing the need for manual location configuration.

### Project Structure

- `src/index.html` — Main widget layout and DOM element containers.
- `src/styles.css` — Visual styling, pixel-art assets integration, and theme classes (`night-theme`, `rain-theme`).
- `src/main.js` — Client-side logic: IP geolocation lookup, Open-Meteo data fetching, periodic refresh intervals, and Tauri IPC calls.
- `src-tauri/src/lib.rs` — Rust backend exposing custom window commands (`toggle_pin` and `close_widget`) to the frontend.
- `src-tauri/tauri.conf.json` — Tauri application configuration, window dimensions, bundle identifiers, and build targets.

## Features and Controls

- **Automatic Location Detection:** On launch, the widget queries `get.geojs.io` to determine the user's coordinates and requests localized weather data from Open-Meteo. If the geolocation request fails or is blocked, it falls back to Belgrade (`44.804, 20.4651`).
- **Automatic Data Refresh:** Weather data updates every 15 minutes; the day/night theme check runs every hour.
- **Dynamic Themes:**
  - Switches to `night-theme` between 18:00 and 06:00 local time.
  - Switches to `rain-theme` when current precipitation (`rain`) is greater than `0` mm.
- **Window Controls:**
  - **Dragging:** Click and drag anywhere on the widget card to reposition it on the desktop.
  - **Pin Button:** Toggles "Always on Top" mode via the `toggle_pin` Rust command and locks window dragging while active.
  - **Close Button (Cloud icon):** Terminates the widget via the `close_widget` Rust command.

## Installation (Windows)

1. Navigate to the **Releases** section of this repository.
2. Download the latest NSIS installer (`weather-widget_0.1.0_x64-setup.exe`) or MSI package from the **Assets** list.
3. Run the installer. Because the binary is not signed with a commercial code-signing certificate, Windows SmartScreen may display an unrecognized app warning. Click **More info** and select **Run anyway** to proceed.
4. Ensure **Microsoft Edge WebView2 Runtime** is installed on the target machine (pre-installed by default on Windows 10/11).

## Development

### Prerequisites

- **Node.js** (LTS version recommended)
- **Rust** and Cargo (`rustup`)
- **Tauri Windows Prerequisites:** Microsoft C++ Build Tools and Microsoft Edge WebView2

### Running Locally

1. Clone the repository and navigate to the project directory:
   ```bash
   git clone https://github.com<SofiaKariagina>/weather-widget.git
   cd weather-widget
   ```

2. Install project dependencies:
   ```bash
   npm install
   ```

3. Start the application in development mode with hot-reload:
   ```bash
   npm run tauri dev
   ```
   *(Note: If your `package.json` maps `"dev": "tauri dev"`, you can also run `npm run dev`.)*

## Customization and Modification

- **Location Logic (`src/main.js`):** Modify `getApiUrl()` to change the fallback coordinates, switch geolocation providers, or hardcode a specific city.
- **Weather Parameters (`src/main.js`):** Update the `current=` query parameter in the Open-Meteo URL (e.g., adding `apparent_temperature` or `surface_pressure`) and bind the returned JSON fields in `getWeather()`.
- **Refresh Intervals (`src/main.js`):** Adjust the `setInterval` timers at the bottom of `src/main.js` to change how frequently weather data or themes update.
- **Visual Themes and Layout (`src/styles.css`, `src/index.html`):** Edit CSS rules for `.night-theme` and `.rain-theme` or replace background assets in `src/` to customize the appearance.
- **Window Behavior (`src-tauri/src/lib.rs`, `src-tauri/tauri.conf.json`):** Modify `tauri.conf.json` to adjust default window width, height, or transparency, and edit `src-tauri/src/lib.rs` to add or alter native Rust commands.

## Building for Production

### Installer Build (Recommended for Sharing)

To generate Windows installers (`.exe` NSIS setup and `.msi` package):

```bash
npm run tauri build
```

Compiled installers are output to:
- `src-tauri/target/release/bundle/nsis/`
- `src-tauri/target/release/bundle/msi/`

*(Tauri may automatically download required bundling tools such as NSIS or WiX during the first build.)*

### Standalone Executable

If packaging fails or a single portable binary is preferred, the compiled executable can be found after running a build at:

```text
src-tauri/target/release/weather-widget.exe
```

This binary can be distributed directly (e.g., inside a ZIP archive) to any Windows machine with the same CPU architecture and WebView2 Runtime installed.
