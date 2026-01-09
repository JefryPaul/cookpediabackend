const recipes = require("../models/recipeModel");

//get all recipe
exports.getRecipeController = async (req, res) => {
  console.log("inside the recipe controller");

  try {
    const existingRecipes = await recipes.find();
    res.status(200).json(existingRecipes);
  } catch (error) {
    res.status(500).json(error);
  }
};
//get 3 recipe
exports.getThreeRecipeController = async (req, res) => {
  console.log("inside the 3 recipe controller");

  try {
    const ThreeRecipes = await recipes.find().limit(3);
    res.status(200).json(ThreeRecipes);
  } catch (error) {
    console.error(error); 
    res.status(500).json(error);
  }
};




