import db from '../models/index.js';

const Usuario      = db['usuarios'];
const Modulo       = db['modulos'];
const ModuloUsuario = db['modulo_usuarios'];

/**
 * GET /permisos/usuario/:id_usuario
 * Devuelve todos los módulos (permisos) asignados a un usuario
 */
export const getPermisosByUsuario = async (req, res) => {
  try {
    const { id_usuario } = req.params;

    const usuario = await Usuario.findByPk(id_usuario, {
      attributes: { exclude: ['contraseña'] },
      include: [
        {
          model: Modulo,
          as: 'modulos',
          through: { attributes: ['id_modulo_usuario'] },
        },
      ],
    });

    if (!usuario) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    return res.status(200).json(usuario);
  } catch (error) {
    console.error('Error en getPermisosByUsuario:', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};

/**
 * POST /permisos
 * Asigna un módulo a un usuario
 * Body: { id_usuario, id_modulo }
 */
export const asignarPermiso = async (req, res) => {
  try {
    const { id_usuario, id_modulo } = req.body;

    if (!id_usuario || !id_modulo) {
      return res.status(400).json({ message: 'id_usuario e id_modulo son requeridos' });
    }

    // Verificar que el usuario existe
    const usuario = await Usuario.findByPk(id_usuario);
    if (!usuario) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    // Verificar que el módulo existe
    const modulo = await Modulo.findByPk(id_modulo);
    if (!modulo) {
      return res.status(404).json({ message: 'Módulo no encontrado' });
    }

    // Verificar si el permiso ya existe
    const existe = await ModuloUsuario.findOne({ where: { id_usuario, id_modulo } });
    if (existe) {
      return res.status(409).json({ message: 'El usuario ya tiene acceso a este módulo' });
    }

    const permiso = await ModuloUsuario.create({ id_usuario, id_modulo });

    return res.status(201).json({
      message: 'Permiso asignado exitosamente',
      permiso,
    });
  } catch (error) {
    console.error('Error en asignarPermiso:', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};

/**
 * DELETE /permisos/:id_modulo_usuario
 * Elimina un permiso por su id
 */
export const eliminarPermiso = async (req, res) => {
  try {
    const { id_modulo_usuario } = req.params;

    const permiso = await ModuloUsuario.findByPk(id_modulo_usuario);
    if (!permiso) {
      return res.status(404).json({ message: 'Permiso no encontrado' });
    }

    await permiso.destroy();

    return res.status(200).json({ message: 'Permiso eliminado exitosamente' });
  } catch (error) {
    console.error('Error en eliminarPermiso:', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};

/**
 * DELETE /permisos/usuario/:id_usuario/modulo/:id_modulo
 * Elimina un permiso por id_usuario e id_modulo
 */
export const eliminarPermisoPorUsuarioModulo = async (req, res) => {
  try {
    const { id_usuario, id_modulo } = req.params;

    const permiso = await ModuloUsuario.findOne({ where: { id_usuario, id_modulo } });
    if (!permiso) {
      return res.status(404).json({ message: 'Permiso no encontrado' });
    }

    await permiso.destroy();

    return res.status(200).json({ message: 'Permiso eliminado exitosamente' });
  } catch (error) {
    console.error('Error en eliminarPermisoPorUsuarioModulo:', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};

/**
 * GET /permisos/modulos
 * Lista todos los módulos disponibles
 */
export const getModulos = async (req, res) => {
  try {
    const modulos = await Modulo.findAll();
    return res.status(200).json(modulos);
  } catch (error) {
    console.error('Error en getModulos:', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};
