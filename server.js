
const express = require("express");
const app = express();

app.use(express.json());

let lastUID = "Waiting for card";
let totalScans = 0;

app.get("/", (req, res) => {
  res.send(`
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>STMM RFID</title>
    </head>
    <body style="background:#172033;color:white;text-align:center;font-family:Arial;padding:25px">
      <h1 style="color:#20c878">STMM RFID SYSTEM</h1>
      <h3>LAST CARD UID</h3>
      <h2 id="uid">Waiting for card</h2>
      <h3>TOTAL SCANS</h3>
      <h2 id="count">0</h2>

      <script>
        setInterval(async () => {
          const response = await fetch('/data');
          const data = await response.json();
          document.getElementById('uid').innerText = data.uid;
          document.getElementById('count').innerText = data.count;
        }, 1000);
      </script>
    </body>
    </html>
  `);
});

app.post("/scan", (req, res) => {
  if (!req.body.uid) {
    return res.status(400).json({error: "UID missing"});
  }

  lastUID = req.body.uid;
  totalScans++;

  res.json({status: "OK", uid: lastUID, count: totalScans});
});

app.get("/data", (req, res) => {
  res.json({uid: lastUID, count: totalScans});
});

app.listen(process.env.PORT || 3000, "0.0.0.0", () => {
  console.log("STMM RFID SERVER READY");
});
