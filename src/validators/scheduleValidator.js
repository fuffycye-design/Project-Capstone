const { z } = require("zod");

const scheduleSchema = z.object({
  facilityId: z
    .number()
    .int()
    .positive("Facility ID tidak valid"),

  day: z
    .string()
    .min(1, "Hari wajib diisi"),

  startTime: z
    .string()
    .min(1, "Jam mulai wajib diisi"),

  endTime: z
    .string()
    .min(1, "Jam selesai wajib diisi"),

  activity: z
    .string()
    .min(3, "Aktivitas minimal 3 karakter"),
});

module.exports = {
  scheduleSchema,
};