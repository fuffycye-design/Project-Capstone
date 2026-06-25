const prisma = require("../prisma/prisma");

const {
  scheduleSchema,
} = require("../validators/scheduleValidator");

const getSchedules = async (req, res) => {
  try {
    const schedules = await prisma.schedule.findMany({
      include: {
        facility: {
          include: {
            category: true,
          },
        },
      },
    });

    res.json({
      success: true,
      data: schedules,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getScheduleById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const schedule = await prisma.schedule.findUnique({
      where: { id },
      include: {
        facility: {
          include: {
            category: true,
          },
        },
      },
    });

    res.json({
      success: true,
      data: schedule,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createSchedule = async (req, res) => {
  try {
    const validatedData = scheduleSchema.parse(req.body);

    const {
      facilityId,
      date,
      startTime,
      endTime,
      status,
    } = validatedData;

    const schedule = await prisma.schedule.create({
      data: {
        facilityId,
        date: new Date(date),
        startTime,
        endTime,
        status,
      },
    });

    res.status(201).json({
      success: true,
      data: schedule,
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

const updateSchedule = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const validatedData = scheduleSchema.parse(req.body);

    const schedule = await prisma.schedule.update({
      where: { id },
      data: {
        ...validatedData,
        date: new Date(validatedData.date),
      },
    });

    res.json({
      success: true,
      data: schedule,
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

const deleteSchedule = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.schedule.delete({
      where: { id },
    });

    res.json({
      success: true,
      message: "Schedule berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getSchedules,
  getScheduleById,
  createSchedule,
  updateSchedule,
  deleteSchedule,
};