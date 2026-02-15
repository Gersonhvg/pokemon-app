const express = require('express');
const pokeRoutes = require('./routes/poke.routes');
const app = express();
const PORT = 3000;

app.use('/pokemon', pokeRoutes);

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Pokemon API</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
        <style>
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }
          body {
            font-family: 'Inter', sans-serif;
            background: linear-gradient(135deg, #ecfdf5, #f0fdf4);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
          }
          .card {
            background: #ffffff;
            padding: 40px;
            border-radius: 16px;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.08);
            text-align: center;
            max-width: 420px;
            width: 100%;
            transition: transform 0.2s ease, box-shadow 0.2s ease;
          }
          .card:hover {

            box-shadow: 0 20px 45px rgba(0, 0, 0, 0.12);
          }

          h1 {
            font-size: 26px;
            font-weight: 700;
            color: #064e3b;
            margin-bottom: 10px;
          }

          p {
            color: #4b5563;
            font-size: 14px;
            margin-bottom: 20px;
          }

          .status {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 8px 16px;
            border-radius: 999px;
            background: #16a34a;
            color: white;
            font-size: 13px;
            font-weight: 600;
          }

          .dot {
            width: 8px;
            height: 8px;
            background: #bbf7d0;
            border-radius: 50%;
            animation: pulse 1.5s infinite;
          }

          @keyframes pulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.4); opacity: 0.6; }
            100% { transform: scale(1); opacity: 1; }
          }

          .footer {
            margin-top: 18px;
            font-size: 12px;
            font-weight: 600;
            color: #6b7280;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>Pokemon App</h1>
          <div class="status">
            <span class="dot"></span>
            Backend is running
          </div>
          <div class="footer">
            API v1.0
          </div>
        </div>
      </body>
    </html>
  `);
});

const app2=app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});