
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

app.post("/analyze", (req, res) => {
  const code = req.body.code;
  let feedback = "";

  if (code.includes("var")) {
    feedback += "⚠️ Avoid using 'var'. Use 'let' or 'const'.<br>";
  }
  if (code.includes("==")) {
    feedback += "⚠️ Use '===' for strict equality.<br>";
  }
  if (code.trim() === "") {
    feedback += "❌ No code entered.";
  }
  if (feedback === "") {
    feedback = "✅ Your code looks clean!";
  }

  res.json({ feedback });
});

app.listen(3000, () => console.log("Server running on port 3000"));
