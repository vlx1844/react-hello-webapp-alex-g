import React, { useContext, useEffect } from "react";
import { Context } from "../routes.jsx";
import { ContactCard } from "../components/ContactCard";
import { useNavigate } from "react-router-dom";

export const Contact = () => {
    const context = useContext(Context);
    const navigate = useNavigate();

    // Verificación de seguridad para asegurar que el contexto está listo
    const store = context ? context.store : { contactos: [] };
    const actions = context ? context.actions : null;

    useEffect(() => {
        if (actions && typeof actions.obtenerContactos === "function") {
            actions.obtenerContactos();
        }
    }, [actions]);

    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1>Lista de Contactos</h1>
                <button className="btn btn-success" onClick={() => navigate("/add")}>
                    Añadir nuevo contacto
                </button>
            </div>

            <div className="card shadow-sm">
                <ul className="list-group list-group-flush">
                    {store.contactos && store.contactos.length > 0 ? (
                        store.contactos.map((contacto) => (
                            <ContactCard key={contacto.id} contacto={contacto} />
                        ))
                    ) : (
                        <li className="list-group-item text-center p-5 text-muted">
                            <h4>No hay contactos en tu agenda</h4>
                            <p className="mb-0">¡Haz clic en el botón verde de arriba para añadir el primero!</p>
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
};