import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../models/index.js';

const Usuario = db['usuarios'];
const JWT_SECRET = process.env.JWT_SECRET ;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '8h';

/**
 * POST /auth/register
 * Registra un nuevo usuario
 */
export const register = async (req, res) => {
  try {
    const { nombre, email, contraseña, rol, numero_telefono } = req.body;

    if (!nombre || !email || !contraseña) {
      return res.status(400).json({ message: 'nombre, email y contraseña son requeridos' });
    }

    // Verificar si el email ya existe
    const existe = await Usuario.findOne({ where: { email } });
    if (existe) {
      return res.status(409).json({ message: 'El email ya está registrado' });
    }

    // Hash de la contraseña
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(contraseña, salt);

    const nuevoUsuario = await Usuario.create({
      nombre,
      email,
      contraseña: hash,
      rol: rol || 'usuario',
      numero_telefono: numero_telefono || null,
    });

    // No devolver la contraseña
    const { contraseña: _, ...usuarioSinPassword } = nuevoUsuario.toJSON();

    return res.status(201).json({
      message: 'Usuario registrado exitosamente',
      usuario: usuarioSinPassword,
    });
  } catch (error) {
    console.error('Error en register:', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};

/**
 * POST /auth/login
 * Autentica un usuario y devuelve un token JWT
 */
export const login = async (req, res) => {
  try {
    const { email, contraseña } = req.body;

    if (!email || !contraseña) {
      return res.status(400).json({ message: 'email y contraseña son requeridos' });
    }

    const usuario = await Usuario.findOne({ where: { email } });
    if (!usuario) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    if (!usuario.activo) {
      return res.status(403).json({ message: 'Usuario inactivo. Contacte al administrador' });
    }

    const passwordValida = await bcrypt.compare(contraseña, usuario.contraseña);
    if (!passwordValida) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const payload = {
      id_usuario: usuario.id_usuario,
      email: usuario.email,
      rol: usuario.rol,
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    const { contraseña: _, ...usuarioSinPassword } = usuario.toJSON();

    return res.status(200).json({
      message: 'Login exitoso',
      token,
      usuario: usuarioSinPassword,
    });
  } catch (error) {
    console.error('Error en login:', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};

/**
 * PUT /auth/update-password/:id
 * Actualiza la contraseña de un usuario
 * Requiere: contraseña_actual y nueva_contraseña en el body
 */
export const updatePassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { contraseña_actual, nueva_contraseña } = req.body;

    if (!contraseña_actual || !nueva_contraseña) {
      return res.status(400).json({ message: 'contraseña_actual y nueva_contraseña son requeridas' });
    }

    if (nueva_contraseña.length < 6) {
      return res.status(400).json({ message: 'La nueva contraseña debe tener al menos 6 caracteres' });
    }

    const usuario = await Usuario.findByPk(id);
    if (!usuario) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    const passwordValida = await bcrypt.compare(contraseña_actual, usuario.contraseña);
    if (!passwordValida) {
      return res.status(401).json({ message: 'La contraseña actual es incorrecta' });
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(nueva_contraseña, salt);

    await usuario.update({ contraseña: hash });

    return res.status(200).json({ message: 'Contraseña actualizada exitosamente' });
  } catch (error) {
    console.error('Error en updatePassword:', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};
