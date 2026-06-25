const prisma = require("../prisma/prisma");

const {
  bookingSchema,
} = require("../validators/bookingValidator");

const getBookings = async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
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
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getBookingById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const booking = await prisma.booking.findUnique({
      where: { id },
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

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking tidak ditemukan",
      });
    }

    res.json({
      success: true,
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createBooking = async (req, res) => {
  try {
    const validatedData = bookingSchema.parse(req.body);

    const {
      userId,
      facilityId,
      bookingDate,
      startTime,
      endTime,
      purpose,
    } = validatedData;

    const booking = await prisma.booking.create({
      data: {
        userId,
        facilityId,
        bookingDate: new Date(bookingDate),
        startTime,
        endTime,
        purpose,
      },
    });

    res.status(201).json({
      success: true,
      data: booking,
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

const updateBooking = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const validatedData = bookingSchema.parse(req.body);

    const booking = await prisma.booking.update({
      where: { id },
      data: {
        ...validatedData,
        bookingDate: new Date(validatedData.bookingDate),
      },
    });

    res.json({
      success: true,
      data: booking,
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

const deleteBooking = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.booking.delete({
      where: { id },
    });

    res.json({
      success: true,
      message: "Booking berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getBookings,
  getBookingById,
  createBooking,
  updateBooking,
  deleteBooking,
};