import initialServices from "../data/services.json" with { type: "json" };

export default class ServiceManager {
    constructor(services = structuredClone(initialServices)) {
        this.services = services;
    }

    getServices() {
        return this.services;
    }

    getServiceById(id) {
        return this.services.find((service) => service.id === id) ?? null;
    }

    addService(serviceData) {
        if (!serviceData || typeof serviceData !== "object" || Array.isArray(serviceData)) {
            throw new TypeError("El servicio debe ser un objeto.");
        }

        const requiredFields = ["name", "description", "duration", "price", "category", "available"];
        const missingFields = requiredFields.filter((field) => {
            const value = serviceData[field];
            return value === undefined || value === null || value === "";
        });

        if (missingFields.length > 0) {
            throw new TypeError(`Faltan campos obligatorios: ${missingFields.join(", ")}.`);
        }

        if (["name", "description", "category"].some((field) => typeof serviceData[field] !== "string" || !serviceData[field].trim())) {
            throw new TypeError("name, description y category deben ser textos no vacíos.");
        }

        if (!Number.isFinite(serviceData.duration) || serviceData.duration <= 0) {
            throw new TypeError("duration debe ser un número mayor que cero.");
        }

        if (!Number.isFinite(serviceData.price) || serviceData.price < 0) {
            throw new TypeError("price debe ser un número igual o mayor que cero.");
        }

        if (typeof serviceData.available !== "boolean") {
            throw new TypeError("available debe ser un booleano.");
        }

        const highestId = this.services.reduce((highest, service) => {
            const serviceId = Number(service.id);
            return Number.isFinite(serviceId) ? Math.max(highest, serviceId) : highest;
        }, 0);
        const newService = { ...serviceData, id: highestId + 1 };

        this.services.push(newService);
        return newService;
    }

    updateService(id, updatedData) {
        const serviceIndex = this.services.findIndex((service) => service.id === id);
        if (serviceIndex === -1) {
            return null;
        }

        this.services[serviceIndex] = {
            ...this.services[serviceIndex],
            ...updatedData,
            id: this.services[serviceIndex].id
        };
        return this.services[serviceIndex];
    }

    deleteService(id) {
        const serviceIndex = this.services.findIndex((service) => service.id === id);
        if (serviceIndex === -1) {
            return null;
        }

        return this.services.splice(serviceIndex, 1)[0];
    }
}