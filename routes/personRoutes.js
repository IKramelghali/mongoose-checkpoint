const express = require("express");
const router = express.Router();

// Import controller functions
const {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
} = require("../controllers/personController");

// Create a single person
// // POST /api/persons
router.post("/", createAndSavePerson);

// Create multiple people
// // POST /api/persons/bulk
router.post("/bulk", createManyPeople);

//  Find all people by name
// // GET /api/persons/name/:name
router.get("/name/:name", findPeopleByName);


//  Find person by ID
// // GET /api/persons/id/:id
router.get("/id/:id", findPersonById);


// Find one person by favorite food
// // GET /api/persons/food/:food
router.get("/food/:food", findOneByFood);

//  Find → Edit → Save (add "hamburger" to favoriteFoods)
// // PUT /api/persons/addFood/:id
router.put("/addFood/:id", findEditThenSave);

//  Find one person by name and update age to 20
// // PUT /api/persons/updateAge/:name
router.put("/updateAge/:name", findAndUpdate);

//  Delete a person by ID
// // DELETE /api/persons/id/:id
router.delete("/id/:id", removeById);

//  Delete many people named Mary
// // DELETE /api/persons/deleteMary
router.delete("/deleteMary", removeManyPeople);



module.exports = router;
