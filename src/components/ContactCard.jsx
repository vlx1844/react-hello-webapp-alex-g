import React, { useContext } from "react";
import { Context } from "../routes.jsx";
import { useNavigate } from "react-router-dom";

export const ContactCard = ({ contacto }) => {
    const context = useContext(Context);
    const actions = context ? context.actions : null;
    const navigate = useNavigate();

    const handleEliminar = () => {
        if (actions && confirm(`¿Estás seguro de que deseas eliminar a ${contacto.name}?`)) {
            actions.eliminarContacto(contacto.id);
        }
    };

    const handleEditar = () => {
        // Redirigimos a la vista de edición pasando el contacto en el estado de la ruta
        navigate(`/edit/${contacto.id}`, { state: { contacto } });
    };

    return (
        <li className="list-group-item p-4">
            <div className="row w-100 align-items-center">
                {/* Imagen por defecto de perfil */}
                <div className="col-12 col-sm-6 col-md-3 text-center mb-3 mb-md-0">
                    <img
                        src="https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                        alt={contacto.name}
                        className="rounded-circle mx-auto d-block img-fluid"
                        style={{ width: "110px", height: "110px", objectFit: "cover" }}
                    />
                </div>
                
                {/* Detalles del Contacto */}
                <div className="col-12 col-sm-6 col-md-6 text-center text-sm-start">
                    <h5 className="mb-2 text-dark font-weight-bold">{contacto.name}</h5>
                    <p className="text-muted mb-1">
                        <i className="fas fa-map-marker-alt text-secondary me-2"></i>
                        {contacto.address}
                    </p>
                    <p className="text-muted mb-1">
                        <i className="fas fa-phone text-secondary me-2"></i>
                        {contacto.phone}
                    </p>
                    <p className="text-muted mb-0">
                        <i className="fas fa-envelope text-secondary me-2"></i>
                        {contacto.email}
                    </p>
                </div>

                {/* Acciones (Editar / Eliminar) */}
                <div className="col-12 col-md-3 text-center text-md-end mt-3 mt-md-0">
                    <button className="btn btn-outline-secondary me-2 btn-sm" onClick={handleEditar}>
                        <i className="fas fa-pencil-alt"></i>
                    </button>
                    <button className="btn btn-outline-danger btn-sm" onClick={handleEliminar}>
                        <i className="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        </li>
    );
};