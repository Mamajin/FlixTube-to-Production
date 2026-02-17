const express = require("express");
const path = require("path");

// allow default port for convenience
const PORT = process.env.PORT || 4000;

const app = express();

// Serve static assets (images) from public folder.
app.use(express.static("public"));

// Hard-coded advertisement data.  Photos are expected to be available under /images.
const ads = [
    { name: "Shopee", url: "https://shopee.com", image: "/images/shopee.png" },
    { name: "Lazada", url: "https://lazada.com", image: "/images/lazada.png" },
    { name: "Kaidee", url: "https://kaidee.com", image: "/images/kaidee.png" },
];

// Returns list of ads in JSON form so that the gateway can render them.
app.get("/advertise", (req, res) => {
    res.json({ ads });
});

app.listen(PORT, () => {
    console.log("Advertise service online.");
});
