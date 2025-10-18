const tasksRepo = require("../repositories/tasksRepo");

const create = (data) => {
  const { title, description, dueDate } = data;
  const newTask = {
    id: null,
    title,
    description: description || "",
    dueDate: dueDate || null,
    status: "pending"
  };
  return tasksRepo.save(newTask);
};

const list = (status) => {
  if (status) return tasksRepo.findAllByStatus(status);
  return tasksRepo.findAll();
};

const updateStatus = (id, status) => {
  const task = tasksRepo.findById(id);
  if (!task) throw new Error("Tarea no encontrada");
  task.status = status;
  return tasksRepo.save(task);
};

const remove = (id) => {
  tasksRepo.delete(id);
};

module.exports = { create, list, updateStatus, remove };
