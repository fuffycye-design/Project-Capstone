const prisma = require("../prisma/prisma");

const {
  categorySchema,
} = require("../validators/categoryValidator");

const getCategories = async (req, res) => {
  try {
    const categories = await prisma.category.findMany();

    res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createCategory = async (req, res) => {
  try {
    const validatedData = categorySchema.parse(req.body);

    const { name } = validatedData;

    const category = await prisma.category.create({
      data: { name },
    });

    res.status(201).json({
      success: true,
      data: category,
    });
  } catch (error) {
    if (error.name === "ZodError") {
      return res.status(400).json({
        success: false,
        errors: error.issues,
      });
    }

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateCategory = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const validatedData = categorySchema.parse(req.body);

    const { name } = validatedData;

    const category = await prisma.category.update({
      where: { id },
      data: { name },
    });

    res.status(200).json({
      success: true,
      data: category,
    });
  } catch (error) {
    if (error.name === "ZodError") {
      return res.status(400).json({
        success: false,
        errors: error.issues,
      });
    }

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.category.delete({
      where: { id },
    });

    res.status(200).json({
      success: true,
      message: "Category berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};