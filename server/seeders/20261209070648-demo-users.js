'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('users', [{
      name: 'hanzo',
      email: 'hhaannzzoo99@mail.com',
      password_hash: '$2b$10$contohHashBcryptYangPanjang...',
      created_at: new Date(),
      updated_at: new Date(),
    }]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', null, {});
  },
};