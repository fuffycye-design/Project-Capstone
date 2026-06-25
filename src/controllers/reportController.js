const prisma = require("../prisma/prisma");

const {
  reportSchema,
} = require("../validators/reportValidator");

const getReports = async (req, res) => {
  try {
    const reports = await prisma.report.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        facility: true,
      },
    });

    res.json({
      success: true,
      data: reports,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getReportById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const report = await prisma.report.findUnique({
      where: { id },
      include: {
        user: true,
        facility: true,
      },
    });

    res.json({
      success: true,
      data: report,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createReport = async (req, res) => {
  try {
    const validatedData = reportSchema.parse(req.body);

    const {
      userId,
      facilityId,
      description,
      status,
    } = validatedData;

    const report = await prisma.report.create({
      data: {
        userId,
        facilityId,
        description,
        status,
      },
    });

    res.status(201).json({
      success: true,
      data: report,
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

const updateReport = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const validatedData = reportSchema.parse(req.body);

    const report = await prisma.report.update({
      where: { id },
      data: validatedData,
    });

    res.json({
      success: true,
      data: report,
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

const deleteReport = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.report.delete({
      where: { id },
    });

    res.json({
      success: true,
      message: "Report berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getReports,
  getReportById,
  createReport,
  updateReport,
  deleteReport,
};