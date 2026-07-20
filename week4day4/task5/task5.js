// Task 8 (45 min) - Canvas Chart from Data
// 472. Draw a bar chart of 12-month sales data: labelled axes, gridlines, bars with a linear gradient
// 473. Animate bars growing from zero height using requestAnimationFrame with ease-out
// 474. Add mouse hover: detect which bar is under cursor, show tooltip with exact value
// 475. Export chart as PNG using canvas.toDataURL() - trigger a file download

const canvas = document.getElementById("chartCanvas");
const ctx = canvas.getContext("2d");

const dpr = window.devicePixelRatio || 1;
canvas.width = 800 * dpr;
canvas.height = 400 * dpr;
canvas.style.width = "800px";
canvas.style.height = "400px";
ctx.scale(dpr, dpr);

const data = [
  { label: "Jan", value: 45000 },
  { label: "Feb", value: 62000 },
  { label: "Mar", value: 58000 },
  { label: "April", value: 71000 },
  { label: "May", value: 34000 },
  { label: "Jun", value: 23000 },
  { label: "Jul", value: 24000 },
  { label: "Aug", value: 25000 },
  { label: "Sept", value: 31000 },
  { label: "Oct", value: 34000 },
  { label: "Nov", value: 38000 },
  { label: "Dec", value: 42000 },
];

const total = data.reduce((acc, cur) => acc + cur.value, 0);

const avg = (total / 12).toFixed(2);

const padding = { top: 40, right: 40, bottom: 60, left: 60 };
const chartWidth = 800 - padding.left - padding.right;
const chartHeight = 400 - padding.top - padding.bottom;

const maxValue = Math.max(...data.map((d) => d.value));
const barWidth = (chartWidth / data.length) * 0.8;
const barGap = (chartWidth / data.length) * 0.2;
const valueScale = chartHeight / maxValue;

function drawBarChart(ctx, data) {
  ctx.clearRect(0, 0, 800, 400);

  ctx.strokeStyle = "#333";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padding.left, padding.top);
  ctx.lineTo(padding.left, 400 - padding.bottom);
  ctx.lineTo(800 - padding.right, 400 - padding.bottom);
  ctx.stroke();

  data.forEach((item, index) => {
    const x = padding.left + index * (barWidth + barGap) + barGap / 2;
    const barHeight = item.value * valueScale;
    const y = 400 - padding.bottom - barHeight;

    const gradient = ctx.createLinearGradient(x, y, x, 400 - padding.bottom);
    gradient.addColorStop(0, "#4A90E2");
    gradient.addColorStop(1, "#357ABD");
    ctx.fillStyle = gradient;
    ctx.fillRect(x, y, barWidth, barHeight);

    ctx.fillStyle = "#333";
    ctx.font = "12px Arial";
    ctx.textAlign = "center";
    ctx.fillText(item.value.toLocaleString(), x + barWidth / 2, y - 5);

    ctx.fillText(item.label, x + barWidth / 2, 400 - padding.bottom + 20);
  });

  const ySteps = 5;
  for (let i = 0; i <= ySteps; i++) {
    const value = (maxValue / ySteps) * i;
    const y = 400 - padding.bottom - value * valueScale;

    ctx.fillStyle = "#666";
    ctx.font = "11px Arial";
    ctx.textAlign = "right";
    ctx.fillText(value.toLocaleString(), padding.left - 10, y + 4);

    ctx.strokeStyle = "#E0E0E0";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(800 - padding.right, y);
    ctx.stroke();
  }
}

// drawBarChart(ctx, data);

function drawAxes(ctx) {
  const ySteps = 5;
  for (let i = 0; i <= ySteps; i++) {
    const value = (maxValue / ySteps) * i;
    const y = 400 - padding.bottom - value * valueScale;

    ctx.fillStyle = "#666";
    ctx.font = "11px Arial";
    ctx.textAlign = "right";
    ctx.fillText(value.toLocaleString(), padding.left - 10, y + 4);

    ctx.strokeStyle = "#E0E0E0";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(800 - padding.right, y);
    ctx.stroke();
  }
}

function drawLabels(ctx, data) {
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padding.left, padding.top);
  ctx.lineTo(padding.left, 400 - padding.bottom);
  ctx.lineTo(800 - padding.right, 400 - padding.bottom);
  ctx.stroke();

  ctx.strokeStyle = "red";
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  const avgHeight = avg * valueScale;
  ctx.moveTo(padding.left, avgHeight);
  ctx.lineTo(800 - padding.right, avgHeight);
  ctx.stroke();

  ctx.fillStyle = "red";
  ctx.font = "6px Arial";
  ctx.textAlign = "center";
  ctx.fillText(`Avg. ${avg}`, 800 - padding.right + 22, avgHeight - 2);

  data.forEach((item, index) => {
    const x = padding.left + index * (barWidth + barGap) + barGap / 2;
    const barHeight = item.value * valueScale;
    const y = 400 - padding.bottom - barHeight;
    ctx.fillStyle = "#333";
    ctx.font = "12px Arial";
    ctx.textAlign = "center";
    ctx.fillText(item.value.toLocaleString(), x + barWidth / 2, y - 5);

    ctx.fillText(item.label, x + barWidth / 2, 400 - padding.bottom + 20);
  });
}

function animateBarChart(ctx, data, duration = 1000) {
  const startTime = performance.now();

  function animate(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    const easeOutQuad = (t) => t * (2 - t);
    const easedProgress = easeOutQuad(progress);

    ctx.clearRect(0, 0, 800, 400);

    drawAxes(ctx);

    data.forEach((item, index) => {
      const x = padding.left + index * (barWidth + barGap) + barGap / 2;
      const finalHeight = item.value * valueScale;
      const currentHeight = finalHeight * easedProgress;
      const y = 400 - padding.bottom - currentHeight;

      const gradient = ctx.createLinearGradient(x, y, x, 400 - padding.bottom);
      gradient.addColorStop(0, "#4A90E2");
      gradient.addColorStop(1, "#357ABD");
      ctx.fillStyle = gradient;
      ctx.fillRect(x, y, barWidth, currentHeight);
    });

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      drawLabels(ctx, data);
    }
  }

  requestAnimationFrame(animate);
}

animateBarChart(ctx, data);

let hoveredBar = null;

canvas.addEventListener("mousemove", (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  let newHoveredBar = null;
  data.forEach((item, index) => {
    const barX = padding.left + index * (barWidth + barGap) + barGap / 2;
    const barHeight = item.value * valueScale;
    const barY = 400 - padding.bottom - barHeight;

    if (
      x >= barX &&
      x <= barX + barWidth &&
      y >= barY &&
      y <= 400 - padding.bottom
    ) {
      newHoveredBar = index;
    }
  });

  if (newHoveredBar !== hoveredBar) {
    hoveredBar = newHoveredBar;
    redrawChart();
  }
});

function redrawChart() {
  drawBarChart(ctx, data);

  if (hoveredBar !== null) {
    const item = data[hoveredBar];
    const barX = padding.left + hoveredBar * (barWidth + barGap) + barGap / 2;
    const barHeight = item.value * valueScale;
    const barY = 400 - padding.bottom - barHeight;

    const tooltipText = `${item.label}: $${item.value.toLocaleString()}`;
    ctx.font = "14px Arial";
    const textWidth = ctx.measureText(tooltipText).width;
    const tooltipX = barX + barWidth / 2 - textWidth / 2 - 10;
    const tooltipY = barY - 40;

    ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
    ctx.fillRect(tooltipX, tooltipY, textWidth + 20, 30);

    ctx.fillStyle = "#FFF";
    ctx.textAlign = "center";
    ctx.fillText(tooltipText, barX + barWidth / 2, tooltipY + 20);
  }
}

const downloadBtn = document.querySelector("a");

downloadBtn.setAttribute("href", canvas.toDataURL());
