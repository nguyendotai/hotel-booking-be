import express from "express";

const app = express();
const PORT = 3000;

// middleware
app.use(express.json());

// route test
app.get("/", (req, res) => {
  res.send("Hello World 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});