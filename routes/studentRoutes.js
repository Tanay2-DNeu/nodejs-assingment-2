import express from "express";

import {
  getStudents,
  filterStudents,
  deleteStudent,
} from "../controllers/studentController.js";

const router = express.Router();

router.get("/", getStudents);

router.get("/filter", filterStudents);

router.delete("/:id", deleteStudent);

export default router;
