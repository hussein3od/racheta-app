const prisma = require("../db");

const getAllVisits = async () => {
  const visits = await prisma.visit.findMany({
    include: { patient: true },
  });
  return visits;
};

const getVisitById = async (id) => {
  const visit = await prisma.visit.findUnique({
    where: { id },
    include: { patient: true },
  });
  return visit;
};

const insertVisit = async (formData) => {
  const visit = await prisma.visit.create({
    data: formData,
  });
  return visit;
};

const updateVisit = async (id, formData) => {
  const visit = await prisma.visit.update({
    where: { id },
    data: formData,
  });
  return visit;
};

const deleteVisit = async (id) => {
  const visit = await prisma.visit.delete({
    where: { id },
  });
  return visit;
};

module.exports = {
  getAllVisits,
  getVisitById,
  insertVisit,
  updateVisit,
  deleteVisit,
};
