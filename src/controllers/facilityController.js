const prisma = require("../prisma/prisma");

const {
  facilitySchema,
} = require("../validators/facilityValidator");

const getFacilities = async (req, res) => {
  try {
    const facilities = await prisma.facility.findMany({
      include: {
        category: true,
      },
    });

    res.json({
      success: true,
      data: facilities,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getFacilityById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const facility = await prisma.facility.findUnique({
      where: { id },
      include: {
        category: true,
      },
    });

    res.json({
      success: true,
      data: facility,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createFacility = async (req, res) => {
  try {
    const validatedData = facilitySchema.parse(req.body);

    const {
      categoryId,
      name,
      location,
      description,
    } = validatedData;

    const facility = await prisma.facility.create({
      data: {
        categoryId,
        name,
        location,
        description,
      },
    });

    res.status(201).json({
      success: true,
      data: facility,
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

const updateFacility = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const validatedData = facilitySchema.parse(req.body);

    const facility = await prisma.facility.update({
      where: { id },
      data: validatedData,
    });

    res.json({
      success: true,
      data: facility,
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

const deleteFacility = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.facility.delete({
      where: { id },
    });

    res.json({
      success: true,
      message: "Facility berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getFacilities,
  getFacilityById,
  createFacility,
  updateFacility,
  deleteFacility,
};