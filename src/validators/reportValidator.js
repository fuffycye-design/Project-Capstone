const { z } = require("zod");

const reportSchema = z.object({
  facilityId: z
    .number()
    .int()
    .positive("Facility ID tidak valid"),

  title: z
    .string()
    .min(3, "Judul minimal 3 karakter"),

  description: z
    .string()
    .min(10, "Deskripsi minimal 10 karakter"),
});

module.exports = {
  reportSchema,
};