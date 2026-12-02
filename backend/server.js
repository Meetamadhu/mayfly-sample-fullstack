const express = require("express");

const app = express();

const menu = [
  { id: 1, name: "Filter coffee", price: 40 },
  { id: 2, name: "Poha", price: 50 },
  { id: 3, name: "Vada pav", price: 30 },
  { id: 4, name: "Masala chai", price: 20 },
];

const special = { name: "Samosa with green chutney", price: 25, note: "Fresh out of the kitchen at 4 pm, while they last" };

// The canteen's hours, in Indian time.
const hours = { open: 8, close: 18 };

function openNow() {
  const hour = Number(new Intl.DateTimeFormat("en-IN", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(new Date()));
  return hour >= hours.open && hour < hours.close;
}

const label = (hour) => `${hour % 12 || 12} ${hour < 12 ? "am" : "pm"}`;

app.get("/api/status", (_req, res) => {
  res.json({ open: openNow(), opensAt: label(hours.open), closesAt: label(hours.close) });
});

app.get("/api/items", (_req, res) => {
  res.json({ items: menu, special, servedBy: process.env.PREVIEW_PR ? `backend for PR #${process.env.PREVIEW_PR}` : "backend" });
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

const port = process.env.PORT || 5000;
app.listen(port, "0.0.0.0", () => console.log(`backend listening on ${port}`));
