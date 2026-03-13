import express from "express";
const app = express();
app.use((req, res) => {
res.status(404).send("404 Page not found");
});
app.listen(3000)