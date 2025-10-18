const express = require("express");
const app = express();
const port = 5002;

app.use(express.json());

// Importar rutas
const taskRoutes = require("./routes/taskRoutes");

// Usar las rutas con prefijo /tasks
app.use("/tasks", taskRoutes);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
