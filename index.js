const express = require('express');
const app = express();
app.use(express.json());
const { connectDb } = require('./db/db.connect')
connectDb();
const Recipe = require('./models/recipe.models')
const cors = require("cors");

app.use(cors());


const PORT = process.env.PORT || 3000;

//  Functions


async function createRecipe(recipeData) {
    try {
        const newRecipe = new Recipe(recipeData);
        return await newRecipe.save();
    } catch (error) {
        throw error;
    }
}

async function getAllRecipes() {
    try {
        return await Recipe.find();
    } catch (error) {
        throw error;
    }
}


async function getRecipeByTitle(recipeTitle) {
    try {
        return await Recipe.findOne({ title: recipeTitle });
    } catch (error) {
        throw error;
    }
}


async function getRecipesByAuthor(authorName) {
    try {
        return await Recipe.find({ author: authorName });
    } catch (error) {
        throw error;
    }
}


async function getRecipesByDifficulty(level) {
    try {
        return await Recipe.find({ difficulty: level });
    } catch (error) {
        throw error;
    }
}

async function updateRecipeBYitsDifficulty(id, datatiupdate) {
    try {
        return await Recipe.findByIdAndUpdate(
            id,
          datatiupdate,
            { new: true }
        );
    } catch (error) {
        throw error;
    }
}


async function updateRecipeTimesAndUpdate(title, datatiupdate) {
    try {
        return await Recipe.findOneAndUpdate({title : title},datatiupdate,
           
            { new: true }
        );
    } catch (error) {
        throw error;
    }
}


async function deleteRecipe(id) {
    try {
        return await Recipe.findByIdAndDelete(id);
    } catch (error) {
        throw error;
    }
}

// routes 

//3    create recipe
app.post('/recipes', async (req, res) => {
    try {
        const recipe = await createRecipe(req.body);
        res.status(201).json(recipe);
    } catch (error) {
        res.status(500).json({ error: "Failed to create recipe" });
    }
});

// 6. get all recipes
app.get('/recipes', async (req, res) => {
    try {
        const recipes = await getAllRecipes();
        res.json(recipes);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch recipes" });
    }
});

// 7. Get recipe by title
app.get('/recipes/details/:title', async (req, res) => {
    try {
        const recipe = await getRecipeByTitle(req.params.title);
        if (recipe) {
            res.json(recipe);
        } else {
            res.status(404).json({ error: "Recipe not found" });

        }
    } catch (error) {
        res.status(500).json({ error: "failed to fetch recipe" });
    }
});

// 8. Get recipes through auther
app.get('/recipes/author/:author', async (req, res) => {
    try {
        const recipes = await getRecipesByAuthor(req.params.author);
        if (recipes.length > 0) {
            res.json(recipes);
        } else {
            res.status(404).json({ error: "no recipes found for this author" });


        }
    } catch (error) {
        res.status(500).json({ error: "failed to fetch recipes" });
    }
});

// 9. recipie by diffculty
app.get('/recipes/difficulty/:level', async (req, res) => {
    try {
        const recipes = await getRecipesByDifficulty(req.params.level);
        if (recipes.length > 0) {
            res.json(recipes);
        } else {
            res.status(404).json({ error: "No recipes found with this level" });
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch recipes" });
    }
});


app.post('/recipes/update/:id', async (req, res) => {
    try {
        const recipe = await updateRecipeBYitsDifficulty(req.params.id, req.body);
        if (recipe) {
            res.json({ message: "Recipe updated",recipe :recipe  });
        } else {
            res.status(404).json({ error: "recipe not found" });
        }
    } catch (error) {
        res.status(500).json({ error: "failed to update" });
    }
});


app.post('/recipes/times/:title', async (req, res) => {
    try {
      
        const recipe = await updateRecipeTimesAndUpdate(req.params.title, req.body);
        if (recipe) {
            res.json({ message: "Recipe times updated", recipe:recipe });
        } else {
            res.status(404).json({ error: "Recipe not found" });
        }
    } catch (error) {
        res.status(500).json({ error: "failed to update recipe times" });
    }
});

// 12 delete recipe 
app.delete('/recipes/:id', async (req, res) => {
    try {
        const recipe = await deleteRecipe(req.params.id);
        if (recipe) {
            res.json({ message: "Recipe deleted", recipe });
        } else {
            res.status(404).json({ error: "Recipe not found" });
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to delete recipe" });
    }
});


app.listen(PORT, () => {
    console.log(` Server running on port ${PORT}`);
});





