require("dotenv").config();

const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use((req, res, next) => {
  const startedAt = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - startedAt;
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });

  next();
});

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>My Week 2 API</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 0;
            min-height: 100vh;
            display: grid;
            place-items: center;
            background: #f4f7fb;
            color: #1f2937;
          }

          main {
            text-align: center;
            padding: 32px;
          }

          h1 {
            margin-bottom: 12px;
            color: #2563eb;
          }
        </style>
      </head>
      <body>
        <main>
          <h1>My Week 2 API!</h1>
          <p>Express server is running successfully.</p>
        </main>
      </body>
    </html>
  `);
});

app.post("/user", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Name and email are required.",
    });
  }

  return res.json({
    message: `Hello, ${name}!`,
    user: {
      name,
      email,
    },
  });
});

app.get("/user/:id", (req, res) => {
  const { id } = req.params;

  res.json({
    message: `User ${id} profile`,
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found.",
  });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      error: "Invalid JSON.",
    });
  }

  console.error(err);

  return res.status(500).json({
    error: "Something went wrong.",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
