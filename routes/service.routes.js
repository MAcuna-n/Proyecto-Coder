import { Router } from "express";
import serviceManager from "../managers/ServiceManager.js";

const router = Router();

// GET: obtener todos los servicios
router.get("/", (req, res) => {
  let services = serviceManager.getAll();

  const { category, available } = req.query;

  if (category) {
    services = services.filter(
      service => service.category === category
    );
  }

  if (available !== undefined) {
    services = services.filter(
      service => service.available === (available === "true")
    );
  }

  return res.status(200).json(services);
});

// GET: obtener un servicio por ID

router.get("/:sid", (req, res) => {
  const { sid } = req.params;

  const service = serviceManager.getById(sid);

  if (!service) {
    return res.status(404).json({
      status: "error",
      message: "Servicio no encontrado"
    });
  }

  return res.status(200).json(service);
});

// POST: crear un servicio
router.post("/", (req, res) => {
  const { name, category, price } = req.body;

  if (
    !name ||
    !category ||
    price === undefined ||
    price === null ||
    price === "" ||
    !Number.isFinite(Number(price)) ||
    Number(price) < 0
  ) {
    return res.status(400).json({
      status: "error",
      message: "Debe enviar nombre, categoría y un precio válido"
    });
  }

  const newService = serviceManager.create(req.body);

  return res.status(201).json(newService);
});

// PUT: actualizar un servicio
router.put("/:sid", (req, res) => {
  const { sid } = req.params;
  const { name, category, price, available } = req.body;

  if (
    !name ||
    !category ||
    price === undefined ||
    price === null ||
    price === "" ||
    !Number.isFinite(Number(price)) ||
    Number(price) < 0 ||
    typeof available !== "boolean"
  ) {
    return res.status(400).json({
      status: "error",
      message: "Debe enviar todos los campos editables con valores válidos"
    });
  }

  const updatedService = serviceManager.update(sid, {
    name,
    category,
    price,
    available
  });

  if (!updatedService) {
    return res.status(404).json({
      status: "error",
      message: "Servicio no encontrado"
    });
  }

  return res.status(200).json(updatedService);
});

// DELETE: eliminar un servicio
router.delete("/:sid", (req, res) => {
  const { sid } = req.params;

  const deleted = serviceManager.delete(sid);

  if (!deleted) {
    return res.status(404).json({
      status: "error",
      message: "Servicio no encontrado"
    });
  }

  return res.status(200).json({
    status: "success",
    message: "Servicio eliminado correctamente"
  });
});

export default router;