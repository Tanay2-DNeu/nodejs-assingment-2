let users = [];

export const getUsers = (req, res) => {
  res.json(users);
};

export const addUser = (req, res) => {
  const user = {
    id: Date.now(),
    username: req.body.username,
    password: req.body.password,
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    created_on: req.body.created_on,
  };

  users.push(user);
  res.json(user);
};

export const deleteUser = (req, res) => {
  const id = parseInt(req.params.id);
  users = users.filter((user) => user.id !== id);
  res.json({ message: "user deleted" });
};

export const searchUser = (req, res) => {
  const query = req.query.username.toLowerCase();
  const result = users.filter((user) =>
    user.username.toLowerCase().includes(query),
  );

  res.json(result);
};
