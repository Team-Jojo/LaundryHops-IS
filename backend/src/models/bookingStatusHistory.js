'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class BookingStatusHistory extends Model {
    static associate(models) {
      BookingStatusHistory.belongsTo(models.Booking, {
        as: 'booking',
        foreignKey: 'booking_id',
      });
      BookingStatusHistory.belongsTo(models.User, {
        as: 'actor',
        foreignKey: 'changed_by',
      });
    }
  }

  BookingStatusHistory.init(
    {
      id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
      booking_id: { type: DataTypes.INTEGER, allowNull: false },
      old_status: { type: DataTypes.STRING(20) },
      new_status: { type: DataTypes.STRING(20), allowNull: false },
      changed_by: { type: DataTypes.INTEGER },
      changed_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
      note: { type: DataTypes.TEXT },
    },
    {
      sequelize,
      modelName: 'BookingStatusHistory',
      tableName: 'booking_status_history',
      underscored: true,
      timestamps: false,
    }
  );

  return BookingStatusHistory;
};
