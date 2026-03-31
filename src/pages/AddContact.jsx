import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

const SLUG = "lista-lilnapoles";
const BASE = "https://playground.4geeks.com/contact";

export const AddContact = () => {
  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "" });

  useEffect(() => {
    if (isEdit) {
      const contact = store.contacts.find((c) => c.id === parseInt(id));
      if (contact) setForm({ name: contact.name, phone: contact.phone || "", email: contact.email || "", address: contact.address || "" });
    }
  }, [id, store.contacts]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isEdit) {
      const resp = await fetch(`${BASE}/agendas/${SLUG}/contacts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const updated = await resp.json();
      dispatch({ type: "update_contact", payload: updated });
    } else {
      const resp = await fetch(`${BASE}/agendas/${SLUG}/contacts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const created = await resp.json();
      dispatch({ type: "add_contact", payload: created });
    }
    navigate("/contacts");
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <h2 className="fw-bold mb-4">{isEdit ? "Edit Contact" : "Add New Contact"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Full Name *</label>
          <input
            className="form-control"
            name="name"
            placeholder="John Doe"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Phone</label>
          <input
            className="form-control"
            name="phone"
            placeholder="+1 234 567 8900"
            value={form.phone}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            className="form-control"
            type="email"
            name="email"
            placeholder="john@example.com"
            value={form.email}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Address</label>
          <input
            className="form-control"
            name="address"
            placeholder="123 Main St, City"
            value={form.address}
            onChange={handleChange}
          />
        </div>
        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            {isEdit ? "Update Contact" : "Save Contact"}
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => navigate("/contacts")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};
