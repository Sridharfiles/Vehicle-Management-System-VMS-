import { Router } from "express";
import prisma from "../lib/prisma.js";
import { authenticateToken } from "../middleware/auth.js";

const router = Router();

const VALID_STATUSES = ["Available", "Assigned", "In Maintenance", "Retired"];

/** Parse and validate a positive integer route ID. */
function parseId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

/** Validate and normalize incoming vehicle payload for create/update. */
function validateVehiclePayload(body) {
  const vin = body?.vin?.trim().toUpperCase();
  const registrationNumber = body?.registrationNumber?.trim().toUpperCase();
  const make = body?.make?.trim();
  const model = body?.model?.trim();
  const year = Number(body?.year);
  const status = body?.status?.trim() || "Available";
  const rawImageUrl = typeof body?.imageUrl === "string" ? body.imageUrl.trim() : "";
  const imageUrl = rawImageUrl || null;

  if (!vin || !registrationNumber || !make || !model || !body?.year) {
    return { error: "VIN, registration number, make, model, and year are required." };
  }
  const maxYear = new Date().getFullYear() + 1;
  if (!Number.isInteger(year) || year < 1900 || year > maxYear) {
    return { error: `Year must be an integer between 1900 and ${maxYear}.` };
  }
  if (!VALID_STATUSES.includes(status)) {
    return { error: `Status must be one of: ${VALID_STATUSES.join(", ")}.` };
  }
  if (
    imageUrl &&
    !/^(https?:\/\/|data:image\/(png|jpeg|jpg|webp|gif);base64,)/i.test(imageUrl)
  ) {
    return { error: "Image must be a valid http(s) URL or uploaded image." };
  }

  return {
    data: { vin, registrationNumber, make, model, year, status, imageUrl },
  };
}

/** Map Prisma unique constraint violations to user-friendly HTTP 409 responses. */
function handlePrismaError(err, res, fallbackMessage) {
  if (err?.code === "P2002") {
    const target = err.meta?.target?.[0] || "field";
    const label = target === "registrationNumber" ? "registration number" : target.toUpperCase();
    return res.status(409).json({ error: `A vehicle with that ${label} already exists.` });
  }
  console.error(fallbackMessage, err);
  return res.status(500).json({ error: fallbackMessage });
}

router.use(authenticateToken);

router.get("/", async (req, res) => {
  try {
    const search = req.query.search?.trim();
    const status = req.query.status?.trim();

    const where = {
      isDeleted: false,
      ...(status && status !== "All" ? { status } : {}),
      ...(search
        ? {
            OR: [
              { vin: { contains: search, mode: "insensitive" } },
              { registrationNumber: { contains: search, mode: "insensitive" } },
              { make: { contains: search, mode: "insensitive" } },
              { model: { contains: search, mode: "insensitive" } },
            ],
          }
        : {}),
    };

    const vehicles = await prisma.vehicle.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        createdBy: {
          select: { id: true, name: true, email: true },
        },
      },
    });

    return res.json(vehicles);
  } catch (err) {
    console.error("Fetch vehicles error:", err);
    return res.status(500).json({ error: "Failed to fetch vehicles." });
  }
});

router.post("/", async (req, res) => {
  const { error, data } = validateVehiclePayload(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  try {
    const vehicle = await prisma.vehicle.create({
      data: {
        ...data,
        createdById: req.user.id,
      },
      include: {
        createdBy: {
          select: { id: true, name: true, email: true },
        },
      },
    });
    return res.status(201).json(vehicle);
  } catch (err) {
    return handlePrismaError(err, res, "Failed to create vehicle.");
  }
});

router.put("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Invalid vehicle ID." });
  }

  const { error, data } = validateVehiclePayload(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  try {
    const existing = await prisma.vehicle.findFirst({
      where: { id, isDeleted: false },
    });
    if (!existing) {
      return res.status(404).json({ error: "Vehicle not found." });
    }

    const updated = await prisma.vehicle.update({
      where: { id },
      data,
      include: {
        createdBy: {
          select: { id: true, name: true, email: true },
        },
      },
    });
    return res.json(updated);
  } catch (err) {
    return handlePrismaError(err, res, "Failed to update vehicle.");
  }
});

router.patch("/:id/soft-delete", async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Invalid vehicle ID." });
  }

  try {
    const existing = await prisma.vehicle.findFirst({
      where: { id, isDeleted: false },
    });
    if (!existing) {
      return res.status(404).json({ error: "Vehicle not found." });
    }

    const softDeleted = await prisma.vehicle.update({
      where: { id },
      data: {
        isDeleted: true,
        deletedAt: new Date(),
      },
    });

    return res.json({
      message: "Vehicle soft-deleted successfully.",
      vehicle: softDeleted,
    });
  } catch (err) {
    console.error("Soft delete error:", err);
    return res.status(500).json({ error: "Failed to soft-delete vehicle." });
  }
});

export default router;

