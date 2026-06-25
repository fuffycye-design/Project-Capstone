const { z } = require("zod");

const categorySchema = z.object({
  name: z
    .string()
    .min(3, "Nama kategori minimal 3 karakter"),
});

module.exports = {
  categorySchema,
};