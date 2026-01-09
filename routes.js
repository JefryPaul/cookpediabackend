const express = require("express");
const { getRecipeController, getThreeRecipeController } = require("./controller/recipeController");
const { registerController, loginController } = require("./controller/userController");
const routes = express.Router();

console.log("ROUTES FILE LOADED");
//get all recipe
routes.get("/all-recipe",getRecipeController)
//get 3 recipe
routes.get("/home-recipes",getThreeRecipeController)
//register
routes.post("/register",registerController)
//login
routes.post("/login",loginController)

module.exports = routes;
