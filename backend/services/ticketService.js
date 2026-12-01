const { TicketModel } = require("../model/TicketModel");
const { httpError } = require("../utils/httpError");

async function createTicket(body) {
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const topic = String(body.topic || "").trim();
  const message = String(body.message || "").trim();

  if (name.length < 2) {
    throw httpError(400, "Name must be at least 2 characters.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw httpError(400, "Enter a valid email address.");
  }
  if (topic.length < 3) {
    throw httpError(400, "Choose or enter a topic.");
  }
  if (message.length < 10) {
    throw httpError(400, "Message must be at least 10 characters.");
  }

  const ticket = await TicketModel.create({ name, email, topic, message });
  return {
    message: "Support ticket saved.",
    ticket: {
      id: ticket._id,
      topic: ticket.topic,
      createdAt: ticket.createdAt,
    },
  };
}

module.exports = { createTicket };
