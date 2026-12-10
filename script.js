// Sample campus graph. Distances are illustrative metres, not real measurements.
// accessible: false means the walkway is excluded when "Prefer accessible routes" is checked.
const locations = [
  { id: "gate", name: "Main Gate", x: 10, y: 50 },
  { id: "admin", name: "Admin Block", x: 32, y: 22 },
  { id: "library", name: "Library", x: 55, y: 18 },
  { id: "canteen", name: "Canteen", x: 77, y: 43 },
  { id: "lab", name: "Computer Lab", x: 53, y: 72 },
  { id: "auditorium", name: "Auditorium", x: 27, y: 80 },
  { id: "sports", name: "Sports Ground", x: 88, y: 82 }
];

const walkways = [
  { from:"gate", to:"admin", distance:180, accessible:true },
  { from:"gate", to:"auditorium", distance:260, accessible:true },
  { from:"admin", to:"library", distance:120, accessible:true },
  { from:"admin", to:"lab", distance:230, accessible:false },
  { from:"library", to:"canteen", distance:170, accessible:true },
  { from:"library", to:"lab", distance:190, accessible:true },
  { from:"auditorium", to:"lab", distance:210, accessible:true },
  { from:"lab", to:"canteen", distance:160, accessible:true },
  { from:"canteen", to:"sports", distance:220, accessible:false },
  { from:"lab", to:"sports", distance:250, accessible:true }
];

const startSelect = document.getElementById("start");
const destinationSelect = document.getElementById("destination");
const accessibleCheck = document.getElementById("accessible");
const resultBox = document.getElementById("result");
const nodeLayer = document.getElementById("mapNodes");
const svg = document.getElementById("paths");

function getLocation(id) { return locations.find(location => location.id === id); }

function buildControls() {
  locations.forEach(location => {
    const a = new Option(location.name, location.id);
    const b = new Option(location.name, location.id);
    startSelect.add(a);
    destinationSelect.add(b);
  });
  startSelect.value = "gate";
  destinationSelect.value = "sports";
}

function buildMap() {
  nodeLayer.innerHTML = "";
  svg.innerHTML = "";
  walkways.forEach(edge => {
    const a = getLocation(edge.from), b = getLocation(edge.to);
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", a.x * 8); line.setAttribute("y1", a.y * 4.7);
    line.setAttribute("x2", b.x * 8); line.setAttribute("y2", b.y * 4.7);
    line.setAttribute("class", "edge");
    line.dataset.edge = `${edge.from}-${edge.to}`;
    svg.appendChild(line);
  });
  locations.forEach(location => {
    const node = document.createElement("div");
    node.className = "node";
    node.id = `node-${location.id}`;
    node.style.left = `${location.x}%`;
    node.style.top = `${location.y}%`;
    node.innerHTML = `${location.name}<small>Campus location</small>`;
    nodeLayer.appendChild(node);
  });
}

function dijkstra(startId, endId, accessibleOnly) {
  const distances = Object.fromEntries(locations.map(location => [location.id, Infinity]));
  const previous = {};
  const unvisited = new Set(locations.map(location => location.id));
  distances[startId] = 0;

  while (unvisited.size) {
    let current = null;
    for (const id of unvisited) {
      if (current === null || distances[id] < distances[current]) current = id;
    }
    if (current === null || distances[current] === Infinity) break;
    if (current === endId) break;
    unvisited.delete(current);

    walkways.filter(edge =>
      (edge.from === current || edge.to === current) &&
      (!accessibleOnly || edge.accessible)
    ).forEach(edge => {
      const neighbor = edge.from === current ? edge.to : edge.from;
      if (!unvisited.has(neighbor)) return;
      const candidate = distances[current] + edge.distance;
      if (candidate < distances[neighbor]) {
        distances[neighbor] = candidate;
        previous[neighbor] = current;
      }
    });
  }

  if (distances[endId] === Infinity) return null;
  const path = [];
  let current = endId;
  while (current) {
    path.unshift(current);
    if (current === startId) break;
    current = previous[current];
  }
  return { path, distance: distances[endId] };
}

function clearHighlights() {
  document.querySelectorAll(".node").forEach(node => node.classList.remove("on-route"));
  document.querySelectorAll(".edge").forEach(line => line.classList.remove("route"));
}

function showRoute() {
  clearHighlights();
  const start = startSelect.value;
  const end = destinationSelect.value;
  const accessibleOnly = accessibleCheck.checked;

  if (start === end) {
    resultBox.innerHTML = "<strong>Choose two different locations.</strong><p>The start and destination must be different.</p>";
    return;
  }

  const answer = dijkstra(start, end, accessibleOnly);
  if (!answer) {
    resultBox.innerHTML = "<strong>No route found.</strong><p>Try turning off accessible-route preference or choosing another destination.</p>";
    return;
  }

  answer.path.forEach(id => document.getElementById(`node-${id}`).classList.add("on-route"));
  for (let i = 0; i < answer.path.length - 1; i++) {
    const a = answer.path[i], b = answer.path[i + 1];
    const line = [...document.querySelectorAll(".edge")].find(item =>
      item.dataset.edge === `${a}-${b}` || item.dataset.edge === `${b}-${a}`
    );
    if (line) line.classList.add("route");
  }

  const names = answer.path.map(id => getLocation(id).name);
  resultBox.innerHTML = `<strong>Shortest route found</strong><p>${names.join(" → ")}</p><p><b>Total distance:</b> ${answer.distance} metres</p><p><b>Stops:</b> ${answer.path.length}</p><p><b>Mode:</b> ${accessibleOnly ? "Accessible walkways only" : "All walkways"}</p>`;
}

document.getElementById("findRoute").addEventListener("click", showRoute);
document.getElementById("reset").addEventListener("click", () => {
  startSelect.value = "gate";
  destinationSelect.value = "sports";
  accessibleCheck.checked = false;
  clearHighlights();
  resultBox.innerHTML = "<strong>Your route will appear here.</strong><p>Select a starting point and destination.</p>";
});

buildControls();
buildMap();
showRoute();
