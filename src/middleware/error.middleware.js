const errorMiddleware = (error, req, res, next) => {
  const status = error.status || 500;

  res.status(status).json({
    message: error.message || "Error interno del servidor"
  });
};

export default errorMiddleware;
