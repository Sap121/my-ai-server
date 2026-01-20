import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.post("/chat", async (req, res) => {
    const userMessage = req.body.message;

    const aiResponse = await fetch("YOUR_AI_API_URL", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer YOUR_API_KEY"
        },
        body: JSON.stringify({
            prompt: userMessage,
            max_tokens: 100
        })
    });

    const data = await aiResponse.json();
    res.json({ reply: data.choices[0].text });
});

app.listen(3000, () => console.log("Server running on port 3000"));

