import express from "express";

const app = express();

app.listen(3000, () => {
  console.log("Hello From Express.");
});

//endpoints
//get method
//http://localhost:3000/welcome

app.get("/Welcome", async (req, res) => {
  //"handshake from express"

  res.status(200).json({
    message: "Handshake from express.",
  });
});
