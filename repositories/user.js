const db = require("../models");
const baseRepository = require("./baseRespository");

const base = baseRepository(db.users);
base.findByEmail = async (email, options = {}) => {
  return await base.findOne({
    where: { email },
    include: { model: db.roles, as: "role", attributes: ["id", "name"] },
    ...options
  });
};

module.exports = base;
