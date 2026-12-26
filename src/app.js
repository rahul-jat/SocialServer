import express from "express";
import expess from "express";

const PORT = 3000;
const app = express();

app.get("/user", (req, res) => {
  res.send({
    FirstName: "Rahul",
    LastName: "Jat",
    city: "Indore",
  });
});

app.post("/user", (req, res) => {
  console.log("CREATE ->", req.query);

  res.send({
    Message: "CREATED successfully.",
    queryParam: req.query,
    Params: req.params,
  });
});

app.delete("/user/:id", (req, res) => {
  console.log("DELETE ->", req.params);
  res.send({
    Message: "DELETED successfully.",
    queryParam: req.query,
    Params: req.params,
  });
});

app.use("/", (req, res) => {
  console.log("Dafault '/' route for SocialServer Application....");
  res.end("Dafault '/' route for SocialServer Application....");
});

app.listen(PORT, () => {
  console.log(`Express server running on http://localhost:${PORT}`);
});
