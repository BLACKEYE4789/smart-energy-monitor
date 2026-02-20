# Smart Energy Monitor ⚡

Welcome to the **Smart Energy Monitor** repository! This is an interactive, real-time dashboard built with React (Vite) that simulates a household's energy usage, solar generation, EV charging, and costs based on dynamic Time-of-Use tariffs.

---

## 🚀 How to Run the Project Locally

Follow these steps to get the project running on your own device:

### 1. Prerequisites
Make sure you have Node.js installed on your machine. You can download it from [nodejs.org](https://nodejs.org/).
*   **Node.js**: Version 18.0 or higher is recommended.
*   **Git**: Installed on your system to clone the repository.

### 2. Get the Source Code
Clone this project repository or download the source code zip file. If it's a Git repo:
```bash
git clone <your-repository-url>
cd smart-energy-monitor
```

### 3. Install Dependencies
Once inside the project folder, install all the required Node packages:
```bash
npm install
```

### 4. Start the Development Server
Run the Vite development server to launch the app:
```bash
npm run dev
```

### 5. Open it in your Browser
If it doesn't open automatically, hold `Ctrl` and click the local link shown in your terminal, which is usually:
```
http://localhost:5173/
```

---

## 🌐 Live Vercel Deployment Target
If you just want to *view* the live app instead of running code, you can visit the public deployment link:
**[https://smart-energy-monitor-six.vercel.app](https://smart-energy-monitor-six.vercel.app)**

---

## 🛠️ Project Structure

*   **/src/components/** - Contains all the individual UI widgets (Dashboard Cards, Gauges, Charts).
*   **/src/context/** - Includes `EnergyContext.jsx` where the main simulation engine and central state live.
*   **/src/simulation/** - Constants and configurations (Tariff rates, Appliance presets, Weather multipliers).
*   **/src/pages/** - Main route views like Dashboard, Analytics, Grid Status.

If you are modifying the simulation logic — such as changing the electricity pricing, or how fast the battery charges — look inside `src/context/EnergyContext.jsx` and `src/simulation/constants.js`.
