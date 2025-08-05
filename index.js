const express = require("express");
const port = 3000;
const app = express();
const cors = require("cors");
app.use(express.json());

app.use(cors({ origin: "*" }));

app.get("/", (req, res) => {
  res.send(
    "<div style='weidth:100vh;height:100vh;display:flex;justify-content:center;align-items:center;><h1 style='color:red'> hellow world </h1></div>"
  );
});

const emp_controller = require("./controllers/empcontroller");

app.use("/emp", emp_controller);

app.listen(port, () => {
  console.log("app is running" + port);
});
