'use strict';

/**
 * Add database-level CHECK constraints so business rules survive direct SQL,
 * not just application validation.
 */
module.exports = {
  up: async (queryInterface) => {
    const q = (sql) => queryInterface.sequelize.query(sql);

    await q(
      'ALTER TABLE services ADD CONSTRAINT services_price_positive CHECK (price > 0)'
    );
    await q(
      'ALTER TABLE bookings ADD CONSTRAINT bookings_quantity_min CHECK (quantity >= 0.5)'
    );
    await q(
      'ALTER TABLE bookings ADD CONSTRAINT bookings_total_nonnegative CHECK (total_amount >= 0)'
    );
    await q(
      'ALTER TABLE payments ADD CONSTRAINT payments_amount_nonnegative CHECK (amount >= 0)'
    );
  },

  down: async (queryInterface) => {
    const q = (sql) => queryInterface.sequelize.query(sql);

    await q('ALTER TABLE services DROP CONSTRAINT IF EXISTS services_price_positive');
    await q('ALTER TABLE bookings DROP CONSTRAINT IF EXISTS bookings_quantity_min');
    await q('ALTER TABLE bookings DROP CONSTRAINT IF EXISTS bookings_total_nonnegative');
    await q('ALTER TABLE payments DROP CONSTRAINT IF EXISTS payments_amount_nonnegative');
  },
};
