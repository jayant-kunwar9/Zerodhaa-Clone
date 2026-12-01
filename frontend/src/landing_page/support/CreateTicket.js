import React, { useMemo, useState } from "react";
import { api } from "../../api";

const TOPICS = [
  {
    title: "Account opening",
    items: ["Online account opening", "Login problem", "Mobile number change"],
  },
  {
    title: "Trading simulation",
    items: ["Buy or sell order", "Holdings and positions", "Funds and balance"],
  },
  {
    title: "Charges and data",
    items: ["Brokerage in this demo", "Sample market prices", "Something else"],
  },
];

function CreateTicket() {
  const [query, setQuery] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "Online account opening",
    message: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [pending, setPending] = useState(false);

  const visibleTopics = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) {
      return TOPICS;
    }
    return TOPICS.map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.toLowerCase().includes(needle) ||
          group.title.toLowerCase().includes(needle)
      ),
    })).filter((group) => group.items.length > 0);
  }, [query]);

  const update = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (form.message.trim().length < 10) {
      setError("Message must be at least 10 characters.");
      return;
    }
    setPending(true);
    try {
      const result = await api("/support/tickets", {
        method: "POST",
        body: form,
      });
      setSuccess(`Ticket saved. Reference ${result.ticket.id}.`);
      setForm((current) => ({ ...current, message: "" }));
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="container" id="ticket">
      <div className="row p-5 mt-5 mb-3">
        <h1 className="fs-2">Create a support ticket</h1>
        <p className="text-muted">
          Tickets are stored in this project's database. They are not sent to Zerodha.
        </p>
        <div className="col-12 mb-3">
          <input
            className="form-control"
            placeholder="Search help topics"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search help topics"
          />
        </div>
        {visibleTopics.length === 0 && (
          <p className="text-muted">No topic matches that search. Use the form below.</p>
        )}
        {visibleTopics.map((group) => (
          <div className="col-md-4 p-3" key={group.title}>
            <h2 className="fs-5">{group.title}</h2>
            {group.items.map((item) => (
              <button
                type="button"
                className="btn btn-link px-0 d-block text-start"
                key={item}
                onClick={() =>
                  setForm((current) => ({
                    ...current,
                    topic: item,
                  }))
                }
              >
                {item}
              </button>
            ))}
          </div>
        ))}
      </div>
      <form className="row px-5 pb-5" onSubmit={handleSubmit}>
        <div className="col-md-6 mb-3">
          <label className="form-label" htmlFor="ticket-name">
            Name
          </label>
          <input
            id="ticket-name"
            name="name"
            className="form-control"
            value={form.name}
            onChange={update}
            required
          />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label" htmlFor="ticket-email">
            Email
          </label>
          <input
            id="ticket-email"
            name="email"
            type="email"
            className="form-control"
            value={form.email}
            onChange={update}
            required
          />
        </div>
        <div className="col-12 mb-3">
          <label className="form-label" htmlFor="ticket-topic">
            Topic
          </label>
          <input
            id="ticket-topic"
            name="topic"
            className="form-control"
            value={form.topic}
            onChange={update}
            required
          />
        </div>
        <div className="col-12 mb-3">
          <label className="form-label" htmlFor="ticket-message">
            Message
          </label>
          <textarea
            id="ticket-message"
            name="message"
            className="form-control"
            rows="4"
            value={form.message}
            onChange={update}
            required
          />
        </div>
        {error && (
          <div className="col-12">
            <div className="alert alert-danger">{error}</div>
          </div>
        )}
        {success && (
          <div className="col-12">
            <div className="alert alert-success">{success}</div>
          </div>
        )}
        <div className="col-12">
          <button className="btn btn-primary" type="submit" disabled={pending}>
            {pending ? "Saving..." : "Submit ticket"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateTicket;
