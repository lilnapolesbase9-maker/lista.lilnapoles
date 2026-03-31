import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

const BASE = "https://playground.4geeks.com/contact";

export const ContactCard = ({ contact, slug }) => {
  const { dispatch } = useGlobalReducer();
  const navigate = useNavigate();

  const handleDelete = async () => {
    if (!window.confirm(`¿Eliminar a ${contact.name}?`)) return;
    await fetch(`${BASE}/agendas/${slug}/contacts/${contact.id}`, {
      method: "DELETE",
    });
    dispatch({ type: "delete_contact", payload: contact.id });
  };

  return (
    <div style={{
      backgroundColor: "white",
      border: "1px solid #d8d8d8",
      borderRadius: "4px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "20px 28px",
      marginBottom: "8px",
    }}>

      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <img
          src={`https://i.pravatar.cc/90?u=${contact.id}`}
          alt="avatar"
          style={{ width: "86px", height: "86px", borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
        />
        <div>
          <div style={{ fontWeight: "700", fontSize: "1.1rem", color: "#111", marginBottom: "6px" }}>
            {contact.name}
          </div>
          {contact.address && (
            <div style={{ fontSize: "0.85rem", color: "#555", marginBottom: "3px" }}>
              <i className="fa-solid fa-location-dot" style={{ marginRight: "8px", color: "#aaa" }}></i>
              {contact.address}
            </div>
          )}
          {contact.phone && (
            <div style={{ fontSize: "0.85rem", color: "#555", marginBottom: "3px" }}>
              <i className="fa-solid fa-phone" style={{ marginRight: "8px", color: "#aaa" }}></i>
              {contact.phone}
            </div>
          )}
          {contact.email && (
            <div style={{ fontSize: "0.85rem", color: "#3b82c4" }}>
              <i className="fa-solid fa-envelope" style={{ marginRight: "8px", color: "#aaa" }}></i>
              {contact.email}
            </div>
          )}
        </div>
      </div>

      <div style={{ display: "flex", gap: "18px", alignItems: "center" }}>
        <i
          className="fa-solid fa-pencil"
          onClick={() => navigate(`/edit-contact/${contact.id}`)}
          style={{ cursor: "pointer", color: "#666", fontSize: "1rem" }}
        />
        <i
          className="fa-solid fa-trash"
          onClick={handleDelete}
          style={{ cursor: "pointer", color: "#666", fontSize: "1rem" }}
        />
      </div>
    </div>
  );
};
