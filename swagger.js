const swaggerAutogen = require("swagger-autogen")();

const doc = {
  info: {
    title: "Backend API Node.js",
    description: "API MVC con JWT, manejo de archivos, bitacora y errores.",
  },
  host: "localhost:3000",
  schemes: ["http"],
  securityDefinitions: {
    Bearer: {
      type: "apiKey",
      name: "Authorization",
      in: "header",
      description: "Bearer token",
    },
  },
};

swaggerAutogen("./swagger-output.json", ["./index.js"], doc);
