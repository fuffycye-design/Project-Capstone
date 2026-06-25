const { z } = require("zod");

const facilitySchema = z.object({
  name: z
    .string()
    .min(3, "Nama fasilitas minimal 3 karakter"),

  description: z
    .string()
    .min(5, "Deskripsi minimal 5 karakter"),

  location: z
    .string()
    .min(3, "Lokasi wajib diisi"),

  capacity: z
    .number()
    .int()
    .positive("Kapasitas harus lebih dari 0"),

  categoryId: z
    .number()
    .int()
    .positive("Category ID tidak valid"),
});

module.exports = {
  facilitySchema,
};