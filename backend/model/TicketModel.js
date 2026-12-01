const { model } = require("mongoose");

const { TicketSchema } = require("../schemas/TicketSchema");

const TicketModel = new model("Ticket", TicketSchema);

module.exports = { TicketModel };
