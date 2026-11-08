// D3 grouped bar chart: 2024 median home price predictions vs. actual values
// Data comes from my Data-Driven Real Estate Forecasting project
const data = [
  { region: "West",      original: 380888, postRecession: 491796, actual: 549200 },
  { region: "South",     original: 226704, postRecession: 270935, actual: 376300 },
  { region: "Midwest",   original: 180065, postRecession: 212885, actual: 384500 },
  { region: "Northeast", original: 278956, postRecession: 314412, actual: 420400 }
];

// The three bars we draw for each region, with their labels and colors
const keys   = ["original", "postRecession", "actual"];
const labels = { original: "Original model", postRecession: "Post-recession model", actual: "Actual 2024 price" };
const colors = { original: "#9aa5bd", postRecession: "#1f2a44", actual: "#c8102e" };

// Size of the chart and space for the axes
const margin = { top: 40, right: 20, bottom: 40, left: 70 };
const width  = 700 - margin.left - margin.right;
const height = 380 - margin.top - margin.bottom;

// Create the SVG inside the #chart div
const svg = d3.select("#chart")
  .append("svg")
    .attr("viewBox", `0 0 ${width + margin.left + margin.right} ${height + margin.top + margin.bottom}`)
  .append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

// x0: one group per region
const x0 = d3.scaleBand()
  .domain(data.map(d => d.region))
  .range([0, width])
  .padding(0.2);

// x1: the three bars inside each group
const x1 = d3.scaleBand()
  .domain(keys)
  .range([0, x0.bandwidth()])
  .padding(0.08);

// y: price (remember, y = 0 is at the TOP of an SVG)
const y = d3.scaleLinear()
  .domain([0, 600000])
  .range([height, 0]);

// Axes
svg.append("g")
  .attr("transform", `translate(0,${height})`)
  .call(d3.axisBottom(x0));

svg.append("g")
  .call(d3.axisLeft(y).tickFormat(d => "$" + d / 1000 + "k"));

// One <g> per region, moved over to that region's spot
const groups = svg.selectAll(".region")
  .data(data)
  .enter()
  .append("g")
    .attr("transform", d => `translate(${x0(d.region)},0)`);

// Three bars inside each group
groups.selectAll("rect")
  .data(d => keys.map(key => ({ key: key, value: d[key] })))
  .enter()
  .append("rect")
    .attr("x", d => x1(d.key))
    .attr("y", d => y(d.value))
    .attr("width", x1.bandwidth())
    .attr("height", d => height - y(d.value))
    .attr("fill", d => colors[d.key])
  .append("title")   // simple hover tooltip
    .text(d => labels[d.key] + ": $" + d.value.toLocaleString());

// Legend across the top
const legend = svg.selectAll(".legend")
  .data(keys)
  .enter()
  .append("g")
    .attr("transform", (d, i) => `translate(${i * 200}, -30)`);

legend.append("rect")
  .attr("width", 14)
  .attr("height", 14)
  .attr("fill", d => colors[d]);

legend.append("text")
  .attr("x", 20)
  .attr("y", 12)
  .style("font-size", "13px")
  .text(d => labels[d]);
