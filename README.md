Natalia Sanjuan Benachi - 407165
Decisiones de Diseño
El proyecto se estructuró utilizando una arquitectura por capas, separando las 
responsabilidades en **rutas, controladores, servicios y repositorios**. 
Esta división permite un código más claro, organizado y fácil de mantener. 
Las rutas se encargan de recibir las solicitudes y dirigirlas al controlador correspondiente; 
los controladores gestionan la comunicación con la capa de servicios; los servicios contienen la lógica del negocio, 
y los repositorios administran el almacenamiento de los datos en memoria.

La elección de **Express.js** se basó en su simplicidad y eficiencia
para manejar peticiones HTTP, lo que facilita la creación de APIs REST de manera rápida y 
comprensible. Además, esta estructura modular facilita las pruebas y futuras ampliaciones del sistema, 
como la integración con una base de datos real o la adición de nuevas funcionalidades, manteniendo siempre una separación 
clara entre las distintas responsabilidades del sistema. (Y porque lo vemos en el curso)

Vídeo: https://drive.google.com/drive/folders/117o99xIFLXRHkVeprxJjUppHFyc_n846?usp=sharing
