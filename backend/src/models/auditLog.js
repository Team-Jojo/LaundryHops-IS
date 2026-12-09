'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class AuditLog extends Model {
    static associate(models) {
      AuditLog.belongsTo(models.User, { as: 'actor', foreignKey: 'changed_by' });
    }
  }

  AuditLog.init(
    {
      id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
      table_name: { type: DataTypes.STRING(64), allowNull: false },
      record_id: { type: DataTypes.BIGINT, allowNull: false },
      action: { type: DataTypes.STRING(10), allowNull: false },
      old_data: { type: DataTypes.JSONB },
      new_data: { type: DataTypes.JSONB },
      changed_by: { type: DataTypes.INTEGER },
      changed_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    },
    {
      sequelize,
      modelName: 'AuditLog',
      tableName: 'audit_logs',
      underscored: true,
      timestamps: false,
    }
  );

  return AuditLog;
};
