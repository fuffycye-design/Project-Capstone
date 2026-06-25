const { z } = require("zod");

const bookingSchema = z.object({
  userId: z
    .number()
    .int()
    .positive("User ID tidak valid"),

  facilityId: z
    .number()
    .int()
    .positive("Facility ID tidak valid"),

  bookingDate: z
    .string()
    .min(1, "Tanggal booking wajib diisi"),

  startTime: z
    .string()
    .min(1, "Jam mulai wajib diisi"),

  endTime: z
    .string()
    .min(1, "Jam selesai wajib diisi"),

  purpose: z
    .string()
    .min(5, "Tujuan peminjaman minimal 5 karakter"),
});

module.exports = {
  bookingSchema,
};