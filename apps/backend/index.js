import express from "express";

const app = express();
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Running on port ${PORT}`);
});

//endpoints
//localhost:3000/hello
app.get("/hello", (req, res) => {
  res.status(200).json({ message: "Hello World" });
});
