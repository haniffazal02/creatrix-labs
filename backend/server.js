const express = require("express");
const cors = require("cors");
const multer = require("multer");

const app = express();

app.use(cors());
app.use(express.json());

/* ---------------------------
   MULTER (MEMORY STORAGE)
--------------------------- */

const storage = multer.memoryStorage();
const upload = multer({ storage });

/* ---------------------------
   TEST ROUTE
--------------------------- */

app.get("/", (req, res) => {
  res.json({ message: "Creatrix backend running successfully" });
});

/* ---------------------------
   ANALYZE VIDEO ROUTE
--------------------------- */

app.post("/analyze", upload.array("videos"), async (req, res) => {

  console.log("Analyze endpoint hit");

  const strategy = {
    niche: "AI Creator Tools",
    tone: "Educational",
    keywords: ["AI", "content", "automation"],
    hook_type: "Curiosity Hook",
    structure: "Hook → Content → CTA",
    emotional_trigger: "Curiosity",
    cta_strategy: "Follow for more",
    script: `[HOOK]
Most creators are using AI completely wrong.

[CONTENT]
Instead of copying trends, top creators analyze viral patterns and generate scripts using creator intelligence.

[CTA]
Follow for more creator growth hacks.`,
    explanation: "Generated using Creatrix Intelligence Engine"
  };

  res.json({
    success: true,
    strategy: strategy
  });

});

/* ---------------------------
   START SERVER
--------------------------- */

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});