const Person= require("../models/person")


// create and save single person
const createAndSavePerson = async(req,res) =>{
    try {
        //destructuring
        const { name, age, favoriteFoods } = req.body;

        //  Validate name 
        if (!name ) {
            return res.status(400).json({ message: "Name required" });
        }

     const person = new Person({
      name,
      age,
      favoriteFoods,
    });

    //  Save the person to the database
    const savedPerson = await person.save();

    //  Send response
    res.status(201).json({
      message: "Person saved successfully",
      person: savedPerson,
    });

    } catch (error) {
        console.error("❌ Error during person create:", error);

        res.status(500).json({ message: "Server error" });
    }
}
// create multiple person 
const createManyPeople = async (req, res) => {
  try {
    const peopleArray = req.body.people;
    const created = await Person.create(peopleArray);
    res.status(201).json(created);
  } catch (err) {
    console.error("❌ Error creating multiple people:", err);
    res.status(500).json({ message: "Server error" });
  }
};



//find person by name

const findPeopleByName = async (req, res) => {
  try {
    const people = await Person.find({ name: req.params.name });
    res.json(people);
  } catch (err) {
    console.error("❌ Error finding people by name:", err);
    res.status(500).json({ message: "Server error" });
  }
};
//find person by id
const findPersonById = async (req, res) => {
  try {
    const person = await Person.findById(req.params.id);
    res.json(person);
  } catch (err) {
    console.error("❌ Error finding person by ID:", err);
    res.status(500).json({ message: "Server error" });
  }
};
// find by favorite food
const findOneByFood = async (req, res) => {
  try {
    const person = await Person.findOne({ favoriteFoods: req.params.food });
    res.json(person);
  } catch (err) {
    console.error("❌ Error finding person by food:", err);
    res.status(500).json({ message: "Server error" });
  }
};


//find edit and save 
// 6️⃣ Find → Edit → Save
const findEditThenSave = async (req, res) => {
  try {
    const person = await Person.findById(req.params.id);
    person.favoriteFoods.push("hamburger");
    const updated = await person.save();
    res.json(updated);
  } catch (err) {
    console.error("❌ Error editing person:", err);
    res.status(500).json({ message: "Server error" });
  }
};
// find and update(set age to 20)
const findAndUpdate = async (req, res) => {
  try {
    const person = await Person.findOneAndUpdate(
      { name: req.params.name },
      { age: 20 },
      { new: true }
    );
    res.json(person);
  } catch (err) {
    console.error("❌ Error updating person:", err);
    res.status(500).json({ message: "Server error" });
  }
};


//find by id and remove 
const removeById = async (req, res) => {
  try {
    const deleted = await Person.findByIdAndRemove(req.params.id);
    res.json({ message: "Deleted", deleted });
  } catch (err) {
    console.error("❌ Error deleting person:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// remove many people named mary
const removeManyPeople = async (req, res) => {
  try {
    const result = await Person.deleteMany({ name: "Mary" });
    res.json(result);
  } catch (err) {
    console.error("❌ Error deleting many people:", err);
    res.status(500).json({ message: "Server error" });
  }
};



// people who like 



module.exports={
    createAndSavePerson,
    createManyPeople,
    findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,

}
