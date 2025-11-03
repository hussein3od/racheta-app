const prisma = require("../db");

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

const loginOrRegister = async (phone) => {
  let admin = await prisma.admin.findUnique({
    where: { phone },
  });

  const otp = generateOtp();

  if (!admin) {
    admin = await prisma.admin.create({
      data: {
        phone,
        otp,
        otpCreatedAt: new Date(),
      },
    });
  } else {
    admin = await prisma.admin.update({
      where: { phone },
      data: {
        otp,
        otpCreatedAt: new Date(),
      },
    });
  }

  return admin;
};

const verifyOtp = async (phone, otp) => {
  const admin = await prisma.admin.findUnique({
    where: { phone },
  });

  if (!admin) {
    throw new Error("Admin not found");
  }

  const isOtpValid =
    admin.otp === otp &&
    admin.otpCreatedAt &&
    new Date() - new Date(admin.otpCreatedAt) < 5 * 60 * 1000; // صالح 5 دقايق

  if (!isOtpValid) {
    throw new Error("Invalid or expired OTP");
  }

  return admin;
};

module.exports = { loginOrRegister, verifyOtp };
