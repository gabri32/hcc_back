import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Modulo = sequelize.define(
    'modulos',
    {
      id_modulo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nombre:{
     type:DataTypes.STRING,
     allowNull: false
      },
      url: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: 'modulos',
      schema: 'admin',
      timestamps: false,
    }
  );

  Modulo.associate = (db) => {
    Modulo.belongsToMany(db['usuarios'], {
      through: db['modulo_usuarios'],
      foreignKey: 'id_modulo',
      otherKey: 'id_usuario',
      as: 'usuarios',
    });
  };

  return Modulo;
};
