const dataset = [
  { date: "1999-01-01", gdp: 34 },
  { date: "2000-01-01", gdp: 109 },
  { date: "2001-01-01", gdp: 310 },
  { date: "2002-01-01", gdp: 79 },
  { date: "2003-01-01", gdp: 420 },
  { date: "2004-01-01", gdp: 233 },
  { date: "2005-01-01", gdp: 333 },
  { date: "2006-01-01", gdp: 222 },
  { date: "2007-01-01", gdp: 78 },
  { date: "2008-01-01", gdp: 21 },
  { date: "2009-01-01", gdp: 100 },
  { date: "2010-01-01", gdp: 120 },
  { date: "2011-01-01", gdp: 170 },
  { date: "2012-01-01", gdp: 430 },
  { date: "2013-01-01", gdp: 450 },
  { date: "2014-01-01", gdp: 780 },
  { date: "2015-01-01", gdp: 450 },
  { date: "2016-01-01", gdp: 760 },
  { date: "2017-01-01", gdp: 120 },
  { date: "2018-01-01", gdp: 140 },
  { date: "2019-01-01", gdp: 240 },
  { date: "2020-01-01", gdp: 240 },
  { date: "2021-01-01", gdp: 470 },
  { date: "2022-01-01", gdp: 250 },
];

const width = 1300;
const height = 400;
const marginTop = 20;
const marginRight = 20;
const marginBottom = 30;
const marginLeft = 40;

const x = d3
  .scaleBand()
  .domain(dataset.map((d) => d.date))
  .range([marginLeft, width - marginRight])
  .padding(0.1);

const y = d3
  .scaleLinear()
  .domain([0, d3.max(dataset, (d) => d.gdp)])
  .range([height - marginBottom, marginTop]);

const svg = d3
  .select("body")
  .append("svg")
  .attr("width", width)
  .attr("height", height);

svg
  .selectAll(".bar")
  .data(dataset)
  .enter()
  .append("rect")
  .attr("class", "bar")
  .attr("data-date", (d) => d.date)
  .attr("data-gdp", (d) => d.gdp)
  .attr("x", (d) => x(d.date))
  .attr("y", (d) => y(d.gdp))
  .attr("width", x.bandwidth())
  .attr("height", (d) => height - marginBottom - y(d.gdp))
  .on("mouseover", showTooltip)
  .on("mouseout", hideTooltip);

svg
  .append("g")
  .attr("transform", `translate(0,${height - marginBottom})`)
  .call(d3.axisBottom(x));

svg
  .append("g")
  .attr("transform", `translate(${marginLeft},0)`)
  .call(d3.axisLeft(y));

const tooltip = d3.select("#tooltip");

function showTooltip(event, d) {
  tooltip
    .html(`Date: ${d.date}<br>GDP: $${d.gdp} billion`)
    .attr("data-date", d.date)
    .style("left", event.pageX + 10 + "px")
    .style("top", event.pageY - 30 + "px")
    .style("display", "block");
}

function hideTooltip() {
  tooltip.style("display", "none");
}
