const express = require("express");

const app = express();

app.use(express.json());

let users = [
  { id: 1, name: "Ali", email: "ali@gmail.com" },
  { id: 2, name: "Ahmed", email: "ahmed@gmail.com" }
];

// GET - all users
app.get("/users", (req, res) => {
  res.json(users);
});

// POST - add user
app.post("/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email
  };

  users.push(newUser);

  res.json({
    message: "User added successfully",
    user: newUser
  });
});

// PUT - update user
app.put("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(user => user.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.name = req.body.name;
  user.email = req.body.email;

  res.json({
    message: "User updated successfully",
    user: user
  });
});

// DELETE - delete user
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(user => user.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(userIndex, 1);

  res.json({
    message: "User deleted successfully"
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});