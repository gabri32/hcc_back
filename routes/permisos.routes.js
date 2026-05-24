import express from 'express';
import {
  getPermisosByUsuario,
  asignarPermiso,
  eliminarPermiso,
  eliminarPermisoPorUsuarioModulo,
  getModulos,
} from '../controllers/permisos.controller.js';

const router = express.Router();

// GET  /permisos/modulos                          → listar todos los módulos
router.get('/modulos', getModulos);

// GET  /permisos/usuario/:id_usuario              → permisos de un usuario
router.get('/usuario/:id_usuario', getPermisosByUsuario);

// POST /permisos                                  → asignar permiso
router.post('/', asignarPermiso);

// DELETE /permisos/:id_modulo_usuario             → eliminar por id del registro
router.delete('/:id_modulo_usuario', eliminarPermiso);

// DELETE /permisos/usuario/:id_usuario/modulo/:id_modulo  → eliminar por usuario y módulo
router.delete('/usuario/:id_usuario/modulo/:id_modulo', eliminarPermisoPorUsuarioModulo);

export default router;
