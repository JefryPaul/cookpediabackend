require("dotenv").config();

const express = require("express");
const cors = require("cors");

const routes = require("./routes");
const connection = require("./connection");

const cookpediaServer = express();

// middlewares
cookpediaServer.use(cors());

cookpediaServer.use(express.json());

// routes
cookpediaServer.use(routes);

// port
const PORT = 3000;

cookpediaServer.listen(PORT, () => {
  console.log(`running success : ${PORT}`);
});
