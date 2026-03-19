import Task from "../models/Task.js";

export const getTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.user.id }).lean();
  res.render("pages/dashboard", { tasks });
};

export const createTask = async (req, res) => {
  await Task.create({
    title: req.body.title,
    user: req.user.id,
  });
  res.redirect("/dashboard");
};

export const deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.redirect("/dashboard");
};