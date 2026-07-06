const express = require("express");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("hello");
});

//route
app.use("/test", require("./routes/web"));

app.listen(8080, () => {
  console.log("Server running on 8080");
});
