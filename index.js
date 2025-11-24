import express from "express";
import fetch from "node-fetch";

const app = express();

// health check
app.get("/", (req, res) => {
  res.json({ ok: true, message: "DK Proxy Running" });
});

// main DKP endpoint
app.get("/dkp/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const apiUrl = `https://api.digikala.com/v2/product/${id}/`;

    const response = await fetch(apiUrl, { redirect: "manual" });

    if (response.status !== 200) {
      return res.status(response.status).json({
        error: "redirect_or_block",
        status: response.status
      });
    }

    const data = await response.json();
    res.json(data);

  } catch (err) {
    res.status(500).json({ error: "server_error", detail: err.toString() });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Proxy running on port ${port}`));
