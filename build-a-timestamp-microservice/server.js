const express = require("express");

const app = express();
const port = process.env.PORT || 8000;

app.use(express.static("public"));

app.get("/api/:date?", (req, res) => {
  const { date } = req.params;

  let parsed;
  if (!date) {
    parsed = new Date();
  } else if (/^\d+$/.test(date)) {
    parsed = new Date(parseInt(date, 10));
  } else {
    parsed = new Date(date);
  }

  if (Number.isNaN(parsed.getTime())) {
    res.json({ error: "Invalid Date" });
    return;
  }

  res.json({ unix: parsed.getTime(), utc: parsed.toUTCString() });
});

app.listen(port, () => {
  console.log(`Timestamp microservice listening on port ${port}`);
});
