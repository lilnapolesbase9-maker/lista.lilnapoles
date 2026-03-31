import { useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { ContactCard } from "../components/ContactCard";

const SLUG = "lista-lilnapoles";
const BASE = "https://playground.4geeks.com/contact";

export const ContactList = () => {
  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    const loadContacts = async () => {
      let resp = await fetch(`${BASE}/agendas/${SLUG}/contacts`);
      if (!resp.ok) {
        await fetch(`${BASE}/agendas/${SLUG}`, { method: "POST" });
        resp = await fetch(`${BASE}/agendas/${SLUG}/contacts`);
      }
      const data = await resp.json();
      const contacts = Array.isArray(data) ? data : data.contacts ?? [];
      dispatch({ type: "load_contacts", payload: contacts });
    };
    loadContacts();
  }, []);

  return (
    <div style={{ maxWidth: "760px", margin: "0 auto", padding: "30px 20px" }}>

      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "14px" }}>
        <Link to="/add-contact" style={{ textDecoration: "none" }}>
          <button style={{
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "5px",
            padding: "9px 20px",
            fontSize: "0.9rem",
            fontWeight: "500",
            cursor: "pointer",
          }}>
            Add new contact
          </button>
        </Link>
      </div>

      {store.contacts.length === 0 ? (
        <p style={{ textAlign: "center", color: "#aaa", marginTop: "60px" }}>
          No contacts yet. Add one!
        </p>
      ) : (
        store.contacts.map((contact) => (
          <ContactCard key={contact.id} contact={contact} slug={SLUG} />
        ))
      )}

    </div>
  );
};
