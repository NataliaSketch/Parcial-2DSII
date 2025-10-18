let tasks = [];
let nextId = 1;

const save = (task) => {
  if (!task.id) {
    task.id = nextId++;
    tasks.push(task);
  } else {
    const index = tasks.findIndex(t => t.id === task.id);
    tasks[index] = task;
  }
  return task;
};

const findAll = () => tasks;

const findAllByStatus = (status) => tasks.filter(t => t.status === status);

const findById = (id) => tasks.find(t => t.id === id);

const deleteTask = (id) => {
  tasks = tasks.filter(t => t.id !== id);
};

module.exports = { save, findAll, findAllByStatus, findById, delete: deleteTask };
