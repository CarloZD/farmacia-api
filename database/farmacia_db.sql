CREATE DATABASE IF NOT EXISTS farmacia_db;
USE farmacia_db;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  rol ENUM('ADMIN', 'VENDEDOR', 'ALMACEN') NOT NULL,
  createdAt DATETIME NOT NULL,
  updatedAt DATETIME NOT NULL
);

CREATE TABLE IF NOT EXISTS tipo_medicamento (
  CodTipoMed INT AUTO_INCREMENT PRIMARY KEY,
  descripcion VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS especialidad (
  CodEspec INT AUTO_INCREMENT PRIMARY KEY,
  descripcionEsp VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS laboratorio (
  CodLab INT AUTO_INCREMENT PRIMARY KEY,
  razonSocial VARCHAR(150) NOT NULL,
  direccion VARCHAR(150) NOT NULL,
  telefono VARCHAR(20) NOT NULL,
  email VARCHAR(100) NOT NULL,
  contacto VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS medicamento (
  CodMedicamento INT AUTO_INCREMENT PRIMARY KEY,
  descripcionMed VARCHAR(150) NOT NULL,
  fechaFabricacion DATE NOT NULL,
  fechaVencimiento DATE NOT NULL,
  Presentacion VARCHAR(100) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  precioVentaUni DECIMAL(10,2) NOT NULL,
  precioVentaPres DECIMAL(10,2) NOT NULL,
  CodTipoMed INT NOT NULL,
  Marca VARCHAR(100) NOT NULL,
  CodEspec INT NOT NULL,
  FOREIGN KEY (CodTipoMed) REFERENCES tipo_medicamento(CodTipoMed),
  FOREIGN KEY (CodEspec) REFERENCES especialidad(CodEspec)
);

CREATE TABLE IF NOT EXISTS orden_compra (
  NroOrdenC INT AUTO_INCREMENT PRIMARY KEY,
  fechaEmision DATE NOT NULL,
  Situacion VARCHAR(50) NOT NULL,
  Total DECIMAL(10,2) NOT NULL,
  CodLab INT NOT NULL,
  NroFacturaProv VARCHAR(50) NOT NULL,
  FOREIGN KEY (CodLab) REFERENCES laboratorio(CodLab)
);

CREATE TABLE IF NOT EXISTS detalle_orden_compra (
  NroOrdenC INT NOT NULL,
  CodMedicamento INT NOT NULL,
  descripcion VARCHAR(150) NOT NULL,
  cantidad INT NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  montouni DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (NroOrdenC, CodMedicamento),
  FOREIGN KEY (NroOrdenC) REFERENCES orden_compra(NroOrdenC),
  FOREIGN KEY (CodMedicamento) REFERENCES medicamento(CodMedicamento)
);

CREATE TABLE IF NOT EXISTS orden_venta (
  NroOrdenVta INT AUTO_INCREMENT PRIMARY KEY,
  fechaEmision DATE NOT NULL,
  Motivo VARCHAR(100) NOT NULL,
  Situacion VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS detalle_orden_venta (
  NroOrdenVta INT NOT NULL,
  CodMedicamento INT NOT NULL,
  descripcionMed VARCHAR(150) NOT NULL,
  cantidadRequerida INT NOT NULL,
  PRIMARY KEY (NroOrdenVta, CodMedicamento),
  FOREIGN KEY (NroOrdenVta) REFERENCES orden_venta(NroOrdenVta),
  FOREIGN KEY (CodMedicamento) REFERENCES medicamento(CodMedicamento)
);
