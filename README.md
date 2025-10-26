# 🎯 D3 Lolli — Employment Rate Visualization

This project demonstrates how to build a **lollipop chart** using **D3.js (version 7)** to visualize male and female employment rates across multiple countries from 1991 to 2022.

The chart loads two datasets, creates interactive DOM elements, and dynamically updates based on user input. It highlights core data visualization techniques such as data binding, scales, axes, legends, and interactivity.

---

## 📊 Features

- Load and process data from multiple CSV files
- Perform data wrangling and numeric conversion
- Create and style SVG-based charts using D3.js
- Implement dropdown-based interactivity
- Build and customize D3 scales, axes, and legends
- Display gender-based employment rate comparisons over time
- Include smooth transitions for chart updates
- Perform basic data abstraction for understanding dataset structure

---

## 📁 Data

The project uses two CSV files located in the `dataset/` folder:

- `males_data.csv` — Male employment rates (1991–2022)
- `females_data.csv` — Female employment rates (1991–2022)

Each file contains:
- `Country`
- `Year`
- `Employment Rate`

---

## ⚙️ Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/d3-lolli.git
   cd d3-lolli
   ```

2. **Start a local server**
   - You can use **VS Code Live Server** or any local web server.
   - Open the project folder and launch **index.html** using Live Server.

3. **View in browser**
   - Open `index.html` in **Google Chrome** for best results.

---

## 🧩 Implementation Overview

### 1. Chart Initialization
Create an SVG element within the `div` with the id `myDataVis`.  
The SVG has dimensions of `1000px × 600px`.

### 2. Dropdown Menu
Add a country selection dropdown inside the `div` with class `col-3`.  
The dropdown lists 5 countries. When a user changes the selection, the chart updates to show the selected country’s employment rates.

### 3. Data Loading and Wrangling
Load both datasets using `d3.csv()` and convert all numeric fields (e.g., `Year`, `Employment Rate`) to appropriate numeric types or Date objects for time-based scaling.

### 4. Axes and Scales
- **X-axis:** `d3.scaleTime` for years (1990–2023)
- **Y-axis:** `d3.scaleLinear` for employment rate values
- Add axis titles: `Year` (x-axis) and `Employment Rate` (y-axis)

### 5. Lollipop Chart Construction
For each year:
- Draw two lines (male & female) representing employment rates
- Add circles at the top of each line
- Apply color offsets for clarity (e.g., blue for male, pink for female)
- Ensure margins around edges for better layout

### 6. Legend
Add a legend in the upper-right corner identifying male and female colors.  
Include labels and color keys.

### 7. Interactivity
When a new country is selected:
- Update the chart with new male and female data
- Optionally use **D3 transitions** to animate between states

### 8. Data Abstraction
Summarize the datasets to describe:
- Dataset type, availability, and size
- Attribute details (types, ranges, and cardinality)
- Example attribute abstraction for one chosen country

---

## 🧠 Key D3 Concepts Used
- Data binding and join patterns
- D3 domains, ranges, and scales
- SVG shape generation (lines and circles)
- Axis creation and formatting
- Dynamic updates via event listeners
- Transitions and animations
- Data abstraction techniques

---

## 📈 Example Output

The resulting visualization is a **lollipop chart** showing male and female employment rates for the selected country from 1991–2022.

Example layout:

![Employment Rate Lollipop Chart](img/completed.png)

---

