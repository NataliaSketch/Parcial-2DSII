const taskService = require("../services/taskService");

const createTask = (req, res) => {
  const newTask = taskService.create(req.body);
  res.send(`Tarea "${newTask.title}" agregada exitosamente.`);
};

const listTasks = (req, res) => {
  const { status } = req.query;
  const list = taskService.list(status);
  res.json(list);
};

const updateTaskStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const updatedTask = taskService.updateStatus(Number(id), status);
  res.send(`Estado de la tarea #${id} actualizado a "${updatedTask.status}".`);
};

const deleteTask = (req, res) => {
  const { id } = req.params;
  taskService.remove(Number(id));
  res.send(`Tarea #${id} eliminada exitosamente.`);
};

module.exports = { createTask, listTasks, updateTaskStatus, deleteTask };
