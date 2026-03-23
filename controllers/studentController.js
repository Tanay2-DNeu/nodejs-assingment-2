let students = [
  { id: 1, name: "Tanay", branch: "CSE" },
  { id: 2, name: "Rahul", branch: "IT" },
  { id: 3, name: "Amit", branch: "ECE" },
  { id: 4, name: "Priya", branch: "CSE" },
];

export const getStudents = (req, res) => {
  res.json(students);
};

export const filterStudents = (req, res) => {
  const branch = req.query.branch;

  const filtered = students.filter((student) => student.branch === branch);

  res.json(filtered);
};

export const deleteStudent = (req, res) => {
  const id = parseInt(req.params.id);

  students = students.filter((student) => student.id !== id);

  res.json({ message: "Student deleted" });
};
