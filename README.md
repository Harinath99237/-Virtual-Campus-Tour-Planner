# Virtual Campus Tour Planner
Live here: https://harinath99237.github.io/-Virtual-Campus-Tour-Planner/

A beginner-friendly web microproject that models a sample campus as a weighted graph and finds the shortest route using Dijkstra's algorithm.

## Requirements
- Visual Studio Code
- A modern web browser

No Python, Java, database, or external library is required for this starter version.

## How to run
1. Extract `Virtual_Campus_Tour_Planner.zip`.
2. Open the `Virtual_Campus_Tour_Planner` folder in VS Code.
3. Open `index.html`.
4. Run it in a browser. You can use the VS Code Live Server extension if installed, or open the HTML file directly in your browser.

## Project files
- `index.html` — page structure and controls
- `style.css` — page design and responsive layout
- `script.js` — sample campus data, graph, Dijkstra algorithm, and route display

## Sample dataset
The sample campus has seven locations:
Main Gate, Admin Block, Library, Canteen, Computer Lab, Auditorium, and Sports Ground.

Each walkway has a distance in metres and an accessibility flag. Distances are illustrative and are not real campus measurements.

## Algorithm
Dijkstra's algorithm calculates the minimum total distance from the selected start location to the destination. In accessible mode, walkways marked `accessible: false` are ignored.

## Customize the campus
Edit the `locations` and `walkways` arrays near the top of `script.js`.
- Add a location with a unique `id`, display `name`, and map coordinates `x` and `y` (percentages).
- Add a walkway with `from`, `to`, `distance`, and `accessible`.
- Make sure each walkway endpoint matches an existing location ID.

## Important project note
This is a working starter project with a sample campus dataset. Replace the sample names and distances with verified details from your own college if your instructor expects your actual campus. Do not describe the sample data as live or real campus data.
