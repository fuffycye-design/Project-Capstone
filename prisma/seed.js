const prisma = require("../src/prisma/prisma");
const bcrypt = require("bcrypt");

async function main() {
  // Hapus data lama (opsional)
  await prisma.booking.deleteMany();
  await prisma.report.deleteMany();
  await prisma.schedule.deleteMany();
  await prisma.facility.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // User
  const adminPassword = await bcrypt.hash("admin123", 10);
  const userPassword = await bcrypt.hash("user123", 10);

  const admin = await prisma.user.create({
    data: {
      name: "Admin Campus",
      email: "admin@campus.com",
      password: adminPassword,
      role: "admin",
    },
  });

  const user = await prisma.user.create({
    data: {
      name: "Mahasiswa",
      email: "mahasiswa@campus.com",
      password: userPassword,
      role: "user",
    },
  });

  // Category
  const classroom = await prisma.category.create({
    data: {
      name: "Classroom",
    },
  });

  const laboratory = await prisma.category.create({
    data: {
      name: "Laboratory",
    },
  });

  // Facility
  const facility1 = await prisma.facility.create({
    data: {
      categoryId: classroom.id,
      name: "Ruang Kuliah A1",
      location: "Gedung A Lantai 1",
      description: "Ruang kuliah dengan kapasitas 40 orang",
    },
  });

  const facility2 = await prisma.facility.create({
    data: {
      categoryId: laboratory.id,
      name: "Laboratorium Komputer",
      location: "Gedung B Lantai 2",
      description: "Lab komputer dengan 30 unit PC",
    },
  });

  // Booking
  await prisma.booking.create({
    data: {
      userId: user.id,
      facilityId: facility1.id,
      bookingDate: new Date(),
      startTime: "08:00",
      endTime: "10:00",
      purpose: "Praktikum Pemrograman",
      status: "approved",
    },
  });

  // Report
  await prisma.report.create({
    data: {
      userId: user.id,
      facilityId: facility2.id,
      description: "Beberapa komputer tidak dapat digunakan.",
      status: "pending",
    },
  });

  // Schedule
  await prisma.schedule.create({
    data: {
      facilityId: facility1.id,
      date: "2026-06-26",
      startTime: "09:00",
      endTime: "11:00",
      status: "available",
    },
  });

  console.log("✅ Seed berhasil dijalankan");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });