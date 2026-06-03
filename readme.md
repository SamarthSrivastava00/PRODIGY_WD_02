# Professional Stopwatch Web App

## Overview
A high-precision, modern stopwatch web application built with vanilla HTML, CSS, and JavaScript. It features a sleek glassmorphism UI, unlimited lap recording, and keyboard shortcuts for a professional user experience. Timing is handled using `requestAnimationFrame` for maximum accuracy down to the millisecond.

## Features
- **Core Controls**: Start, Pause, Resume, and Reset functionality.
- **Precision Timing**: Millisecond accuracy utilizing the browser's performance APIs.
- **Lap Recording**: Record an unlimited number of laps, displaying the lap number, split time, and total time.
- **Lap Analysis**: Automatically highlights your fastest lap (amber) and slowest lap (red).
- **Glassmorphism UI**: A beautiful, modern dark theme with animated floating background elements and a frosted glass card effect.
- **Responsive Design**: Fully responsive layout that looks great on mobile, tablet, and desktop devices.
- **Keyboard Navigation**: Use your keyboard for quick actions:
  - `Space`: Start / Stop
  - `Enter`: Record Lap
  - `Backspace`: Reset (when stopped)

## Usage Instructions
1. Clone or download this repository.
2. Open the `index.html` file in any modern web browser (Chrome, Firefox, Safari, Edge).
3. Click the **Start** button or press the `Spacebar` to begin timing.
4. Click **Lap** or press `Enter` to record a lap while the timer is running.
5. Click **Stop** or press `Spacebar` again to pause the timer.
6. When paused, click **Reset** or press `Backspace` to clear all laps and reset the timer to zero.

## Screenshots
*(Add screenshots of your project here)*

### Desktop UI
![Desktop View Placeholder](https://via.placeholder.com/800x450/0f172a/3b82f6?text=Stopwatch+UI)

## Future Enhancements
- Export lap history to CSV/TXT format.
- Add sound effects for start/stop/lap actions.
- Add an option to switch between light and dark modes.
- Implement progressive web app (PWA) features for offline usage.
