import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Usuario = sequelize.define(
    'usuarios',
    {
      id_usuario: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nombre: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      contraseña: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      rol: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: 'usuario',
      },
      activo: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      fecha_registro: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      numero_telefono: {
        type: DataTypes.NUMERIC,
        allowNull: true,
      },
    },
    {
      tableName: 'usuarios',
      schema: 'admin',
      timestamps: false,
    }
  );

  return Usuario;
};
