import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const ModuloUsuario = sequelize.define(
    'modulo_usuarios',
    {
      id_modulo_usuario: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      id_usuario: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'usuarios',
          key: 'id_usuario',
        },
      },
      id_modulo: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'modulos',
          key: 'id_modulo',
        },
      },
    },
    {
      tableName: 'modulo_usuarios',
      schema: 'admin',
      timestamps: false,
    }
  );

  return ModuloUsuario;
};
