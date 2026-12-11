import assert from "node:assert/strict";
import test from "node:test";
import ServiceManager from "./ServiceManager.js";

const validService = {
    name: "Consulta",
    description: "Consulta inicial",
    duration: 45,
    price: 2500,
    category: "Salud",
    available: true
};

test("busca servicios existentes y devuelve null si no existen", () => {
    const manager = new ServiceManager();

    assert.equal(manager.getServiceById(1).name, "Corte de pelo");
    assert.equal(manager.getServiceById(999), null);
});

test("crea servicios con id generado y rechaza datos incompletos", () => {
    const manager = new ServiceManager();
    const created = manager.addService({ ...validService, id: 700 });

    assert.equal(created.id, 3);
    assert.throws(() => manager.addService({ name: "Incompleto" }), /Faltan campos obligatorios/);
});

test("actualiza sin permitir cambiar el id y devuelve null si no existe", () => {
    const manager = new ServiceManager();
    const updated = manager.updateService(1, { id: 999, price: 1500 });

    assert.equal(updated.id, 1);
    assert.equal(updated.price, 1500);
    assert.equal(manager.updateService(999, {}), null);
});

test("elimina y devuelve el servicio, o null si no existe", () => {
    const manager = new ServiceManager();
    const deleted = manager.deleteService(1);

    assert.equal(deleted.id, 1);
    assert.equal(manager.getServiceById(1), null);
    assert.equal(manager.deleteService(1), null);
});