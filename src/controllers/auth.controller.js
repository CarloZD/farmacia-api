import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Usuario } from "../models/index.js";
import asyncHandler from "../utils/asyncHandler.js";

export const registrarUsuario = asyncHandler(async (req, res) => {
  const { nombre, email, password, rol } = req.body;

  if (!nombre || !email || !password || !rol) {
    return res.status(400).json({
      message: "Todos los campos son obligatorios"
    });
  }

  const usuarioExiste = await Usuario.findOne({
    where: { email }
  });

  if (usuarioExiste) {
    return res.status(400).json({
      message: "El usuario ya está registrado"
    });
  }

  const passwordEncriptado = await bcrypt.hash(password, 10);

  const usuario = await Usuario.create({
    nombre,
    email,
    password: passwordEncriptado,
    rol
  });

  res.status(201).json({
    message: "Usuario registrado correctamente",
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol
    }
  });
});

export const loginUsuario = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email y contraseña son obligatorios"
    });
  }

  const usuario = await Usuario.findOne({
    where: { email }
  });

  if (!usuario) {
    return res.status(404).json({
      message: "Usuario no encontrado"
    });
  }

  const passwordValido = await bcrypt.compare(password, usuario.password);

  if (!passwordValido) {
    return res.status(401).json({
      message: "Contraseña incorrecta"
    });
  }

  const token = jwt.sign(
    {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "2h"
    }
  );

  res.json({
    message: "Login correcto",
    token,
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol
    }
  });
});
