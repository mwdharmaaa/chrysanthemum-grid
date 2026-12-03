# CSetup (Chrysanthemum Gold Grid)

Chrome Manifest V3 extension (`"name": "CSetup"`, `"version": "1.0.0"`, popup subtitle `Prince Edition`) that transforms GitHub contribution graphs, sparklines, buttons, borders, typography, and commit hover tooltips into either the Chrysanthemum Gold palette or the Yin Yang Monochrome theme.

## Architecture Overview

```text
+--------------------------------------------------------+
|                   GitHub Profile Page                  |
|       (.js-calendar-graph / ContributionCalendar)      |
+---------------------------+----------------------------+
                            | Mutates / SPA Turbo Load
+---------------------------v----------------------------+
|      CalendarObserver (src/features/calendar_observer) |
|    - Listens to turbo:load, turbo:render, pjax:end     |
|    - Debounced MutationObserver for AJAX year flips    |
+---------------------------+----------------------------+
                            |
+---------------------------v----------------------------+
|         GoldStyler (src/features/gold_styler)          |
|    - Delegates to 8 modular stylers in features/styler |
|    - Applies chrysanthemum or yinYang palette tokens   |
|    - Mutates SVG sparklines, icons, borders, buttons   |
+---------------------------+----------------------------+
                            |
+---------------------------v----------------------------+
|      WingedTooltip (src/features/winged_tooltip)       |
|    - Capture-phase delegation & getBoundingClientRect  |
|    - Renders winged, vortex, and Grand 1K+ milestones  |
+---------------------------^----------------------------+
                            | chrome.storage.local + onChanged
+---------------------------+----------------------------+
|           Popup UI (src/popup/popup.html)              |
|    - Theme switcher (chrysanthemum / yinYang)          |
|    - Quick Winged/Plain button + 5 feature toggles     |
+--------------------------------------------------------+
```

## Theme Presets and Features

### 1. Palette Presets (`src/core/palette_config.js`)
- **`chrysanthemum` (Chrysanthemum Gold, Default)**:
  - Level 0: `#16202c` (Deep Midnight Slate)
  - Level 1: `#6a4a1a` (Dark Warm Bronze)
  - Level 2: `#a37226` (Antique Chrysanthemum Gold)
  - Level 3: `#dda034` (Radiant Petal Gold)
  - Level 4: `#ffcb47` (Imperial Crown Gold with radial aura glow)
- **`yinYang` (Yin Yang Monochrome)**:
  - Monochrome dark/white contribution levels (`#141517`, `#32353b`, `#626873`, `#a7aeb9`, `#f4f6f8`), flowing mist/ink/qi CSS animations (`cgg-mist-flow`, `cgg-ink-surge`, `cgg-qi-orbit`), grayscale/white avatar & timeline styling (`TypographyStyler`), white starred-repo icons (`ButtonStyler`), and `src/assets/yinyang_vortex.png` tooltip ornament.

### 2. Popup Controls (`src/popup/popup.html`, `src/popup/popup.js`)
- Theme selector: `Chrysanthemum Gold (Default)` or `Yin Yang (Monochrome)` (`activePalette`)
- Quick mode toggle (`wingsModeBtn`): Winged vs Plain tooltip display
- Toggles: `Card Red Borders` (`enableCrimsonBorders`), `Winged Tooltips` (`enableWingedTooltip`), `Crimson Buttons` (`enableCrimsonButtons`), `Grand 1K+ Milestone` (`enableGrand1kMilestone`, adds triple concentric crimson halo rings + badge on `cgg-grand-1k-day` cells), plus glow (`enableGlow`) and hover animation (`enableHoverAnimation`). (`DEFAULT_SETTINGS.enableSound: false` is defined in `palette_config.js` without a popup toggle.)

### 3. Tooltip Tier Hierarchy (`src/features/winged_tooltip.js`)
- **Kotak 0 (0 contributions)**: Neutral dark pill (`#16202c`), no wings or borders
- **Kotak 1 (Low)**: Crimson border (`#b81d42`)
- **Kotak 2 (Medium)**: Crimson border with gold aura glow (`rgba(255, 203, 71, 0.45)`)
- **Kotak 3 (High)**: Royal gold wings (`wing_left.png`, `wing_right.png`) + gold border (`#dda034`) + glow
- **Kotak 4 (Peak)**: Royal gold wings + pulsing crimson halo ring + gold glow
- **Grand 1K+ Milestone**: Triple concentric crimson halo rings and `Imperial 1K+` (Chrysanthemum) or `TRANSCENDENT 1K+` + 195px `yinyang_vortex.png` ornament (Yin Yang)

## Technology Stack and Functional Breakdown

### 1. Core Languages and Standards
- **Vanilla JavaScript (ES6+)**: Written as IIFE global namespaces (`src/content_main.js`, `src/core/palette_config.js`, `src/features/**/*.js`, `src/popup/popup.js`) with `module.exports` CommonJS export guards for offline testing. Zero npm packages, zero `package.json`, and zero bundler.
- **HTML5 & CSS3**: Declarative popup UI (`src/popup/popup.html`, `popup.css`) and 3 injected content stylesheets (`chrysanthemum.css`, `gold_typography.css`, `winged_tooltip.css`) using CSS Custom Properties, keyframe animations, `backdrop-filter`, CSS filters, and conic/radial/linear gradients.
- **Bash & PowerShell**: `runapp.sh`/`runapp.ps1` launch isolated dev Chrome profiles; `test.sh` and `test.ps1` + 32 `test/unit/*.ps1` scripts verify integrity.

### 2. Chrome Manifest V3 Platform and APIs (`manifest.json`)
- **Manifest V3 (`manifest_version: 3`, no background service worker)**:
  - `permissions`: `["storage"]`
  - `action`: `default_popup: "src/popup/popup.html"`, `default_icon` (`icons/icon-{16,48,128}.png`)
  - `content_scripts`: Injects 19 ordered JS scripts and 3 CSS files at `run_at: "document_end"` across `https://github.com/*` and `file:///*`.
  - `web_accessible_resources`: Exposes `src/assets/*` to `https://github.com/*` and `file:///*`.
- **Chrome Extension APIs**:
  - `chrome.storage.local.get` / `set` (`src/content_main.js`, `src/popup/popup.js`): Persists theme selection and feature flags.
  - `chrome.storage.onChanged` (`src/content_main.js`): Applies popup changes live to open GitHub tabs without reload.
  - `chrome.runtime.getURL` & `chrome.runtime.id` (`src/features/tooltip/asset_resolver.js`): Resolves extension-hosted PNG sprite URLs into CSS variables `--cgg-wing-left`, `--cgg-wing-right`, and `--cgg-yinyang-vortex`.

### 3. DOM, SVG, Styling, and Offline Bridge APIs
- **Primer CSS Variable & Attribute Overrides (`src/features/styler/palette_token_styler.js`)**: Overrides GitHub tokens (`--color-calendar-graph-day-*`, `--contribution-default-bgColor-0..4`, `--fgColor-accent`, `--button-primary-*`, `--borderColor-*`, `--color-avatar-border`) and sets `data-cgg-theme`, `data-cgg-borders`, `data-cgg-buttons`, `data-cgg-wings`, and `data-cgg-hover` on `<html>`.
- **Inline SVG Mutation (`sparkline_styler.js`, `typography_styler.js`, `button_styler.js`)**: Rewrites GitHub `<linearGradient><stop>`, `<mask><polyline|path>`, `<rect>`, `.octicon-mark-github`, and `.octicon-star` nodes dynamically.
- **DOM Observers & Event Delegation**: Uses `MutationObserver` (`calendar_observer.js`) plus GitHub navigation events (`turbo:load`, `turbo:render`, `pjax:end`, `soft-nav:end`); attaches capture-phase `mouseover`/`mouseout`/`focusin`/`focusout` handlers tracked via `WeakSet` (`event_delegator.js`) and computes viewport coordinates via `getBoundingClientRect()` (`positioner.js`).
- **Offline Test Parameter Bridge (`src/content_main.js`)**: Reads `?theme=` and `?wings=` query flags via `URLSearchParams` and `window.__CGG_SETTINGS__` when running outside Chrome on `test/test_page.html`.
- **System Typography & Visual Assets**: Uses native OS UI and monospace font stacks (`-apple-system`, `Segoe UI`, `ui-monospace`) with inline SVG icons in `popup.html` and PNG sprites in `src/assets/`.

### 4. Testing and Verification
- **Offline HTML Mock Profile (`test/test_page.html`, `test/milestone_boat.png`)**: Simulates GitHub contribution grid levels and 1K+ milestone cells locally over `file://`.
- **POSIX Integrity Check (`test.sh`)**: Verifies existence of `manifest.json` and 21 required runtime/asset files.
- **PowerShell Unit Suite (`test.ps1` + 32 `test/unit/*.ps1` scripts)**: Runs static regex/structural assertions across `src/` modules.

## Quickstart & Testing

```bash
# Launch isolated Chrome profile opening test/test_page.html
./runapp.sh        # Linux / macOS (or .\runapp.ps1 on Windows)

# Run integrity checks
./test.sh          # Linux / macOS file presence check
.\test.ps1         # Windows PowerShell 32-script unit check
```

Manual Chrome load: open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select this directory.

## Directory Structure

```text
chrysanthemum-grid/
├── .gitignore
├── README.md
├── manifest.json                       # MV3 manifest ("CSetup", v1.0.0)
├── runapp.sh / runapp.ps1              # Isolated Chrome dev profile launchers
├── test.sh   / test.ps1                # Integrity & PowerShell unit check runners
├── icons/                              # icon.svg, icon-16.png, icon-48.png, icon-128.png
├── src/
│   ├── content_main.js                 # Content entrypoint, storage sync, URLSearchParams
│   ├── assets/
│   │   ├── wing_left.png / wing_right.png
│   │   ├── yinyang_vortex.png          # Yin Yang 1K+ tooltip vortex
│   │   └── dragon_black_left.png / dragon_white_right.png (unloaded assets)
│   ├── core/
│   │   ├── palette_config.js           # Active theme tokens (chrysanthemum, yinYang)
│   │   └── *.js                        # 10 standalone helper modules (not loaded in manifest.json)
│   ├── features/
│   │   ├── calendar_observer.js        # Turbo/PJAX and MutationObserver watcher
│   │   ├── gold_styler.js              # Orchestrator for styler/ submodules
│   │   ├── winged_tooltip.js           # Commit hover tooltip coordinator
│   │   ├── styler/                     # 8 active submodules (tokens, container, typography, sparkline, border, nav, button, css)
│   │   └── tooltip/                    # 6 active submodules (asset_resolver, host_element, text_formatter, level_extractor, positioner, event_delegator) + 2 unloaded (halo_renderer, wing_animator)
│   ├── popup/
│   │   ├── popup.html / popup.css / popup.js
│   └── styles/
│       ├── chrysanthemum.css / gold_typography.css / winged_tooltip.css
│       └── tooltip/*.css               # 5 unloaded split CSS files
└── test/
    ├── test_page.html                  # Offline mock GitHub profile
    ├── milestone_boat.png
    └── unit/                           # 32 PowerShell unit check scripts
```
