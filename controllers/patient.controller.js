const prisma = require("../db");

const getAllPatients = async () => {
  const patients = await prisma.patient.findMany({
    include: { visits: true },
  });
  return patients;
};

const getPatientById = async (id) => {
  const patient = await prisma.patient.findUnique({
    where: { id },
    include: { visits: true },
  });
  return patient;
};

const insertPatient = async (formData) => {
  const patient = await prisma.patient.create({
    data: formData,
  });
  return patient;
};

const updatePatient = async (id, formData) => {
  const patient = await prisma.patient.update({
    where: { id },
    data: formData,
  });
  return patient;
};

const deletePatient = async (id) => {
  const patient = await prisma.patient.delete({
    where: { id },
  });
  return patient;
};

module.exports = {
  getAllPatients,
  getPatientById,
  insertPatient,
  updatePatient,
  deletePatient,
};
