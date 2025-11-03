const prisma = require("../db");

const getAllAdmins = async () => {
  let admins = await prisma.admin.findMany();
  return admins;
};

const getAdminById = async (id) => {
  let admin = await prisma.admin.findUnique({
    where: { id },
  });
  return admin;
};

const insertAdmin = async (formData) => {
  let admin = await prisma.admin.create({
    data: formData,
  });
  return admin;
};

const updateAdmin = async (id, formData) => {
  let admin = await prisma.admin.update({
    where: { id },
    data: formData,
  });
  return admin;
};

const deleteAdmin = async (id) => {
  let admin = await prisma.admin.delete({
    where: { id },
  });
  return admin;
};

module.exports = {
  getAllAdmins,
  getAdminById,
  insertAdmin,
  updateAdmin,
  deleteAdmin,
};
