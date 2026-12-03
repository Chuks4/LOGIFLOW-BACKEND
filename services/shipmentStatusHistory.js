const shipmentRepository = require("../repositories/shipments");
const shipmentStatusHistoryRepo = require("../repositories/shipments_status_history");
const { errorMsg } = require("../utils/util");

const STATUS_HISTORY_MAPPING = {
  Pending: {
    event: "Shipment Created",
    notes: "Shipment has been created and is pending pickup",
  },
  Confirmed: {
    event: "Shipment Confirmed",
    notes: "Shipment has been confirmed and is ready to be assigned",
  },
  Assigned: {
    event: "Shipment Assigned",
    notes: "Shipment has been assigned to a driver",
  },
  "Picked Up": {
    event: "Shipment Picked up",
    notes: "Shipment has been picked up by the driver",
  },
  "In Transit": {
    event: "Shipment in Transit",
    notes: "Shipment is in transit",
  },
  Delivered: {
    event: "Shipment delivered",
    notes: "Shipment has been delivered",
  },
  Cancelled: {
    event: "Shipment cancelled",
    notes: "Shipment has been cancelled",
  },
  Returned: {
    event: "Shipment returned",
    notes: "Shipment has been returned",
  },
};

const recordStatusHistory = async (shipmentId, status, options = {}) => {
  const { updatedBy, transaction } = options;
  const shipment = await shipmentRepository.findById(shipmentId, {
    transaction,
  });

  if (!Object.prototype.hasOwnProperty.call(STATUS_HISTORY_MAPPING, status)) {
    errorMsg("Invalid status", 400);
  }

  if (!shipment) errorMsg("Shipment not found", 404);

  const { event, notes } = STATUS_HISTORY_MAPPING[status];
  const record = await shipmentStatusHistoryRepo.findOne({
    where: { shipmentId, status },
    transaction,
  });

  if (record) {
    await record.update({ event, notes }, { transaction });
    return await shipmentStatusHistoryRepo.findById(record.id, { transaction });
  }

  return await shipmentStatusHistoryRepo.create(
    {
      shipmentId,
      status,
      event,
      notes,
      updatedBy,
    },
    { transaction },
  );
};

module.exports = { recordStatusHistory, STATUS_HISTORY_MAPPING };
