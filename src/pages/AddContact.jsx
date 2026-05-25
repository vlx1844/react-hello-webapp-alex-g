import React, { useState, useEffect, useContext } from "react";
import { Context } from "../routes.jsx";
import { useNavigate, useParams, useLocation } from "react-router-dom";

export const AddContact = () => {
    const context = useContext(Context);
    const actions = context ? context.actions : null;
    
    const navigate = useNavigate();
    const { id } = useParams();
    const location = useLocation();

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");

    useEffect(() => {
        if (id && location.state?.contacto) {
            const c = location.state.contacto;
            setName(c.name || "");
            setPhone(c.phone || "");
            setEmail(c.email || "");
            setAddress(c.address || "");
        }
    }, [id, location.state]);

    const guardarContacto = async (e) => {
        e.preventDefault();

        if (!name.trim() || !phone.trim() || !email.trim() || !address.trim()) {
            alert("Por favor, rellena todos los campos.");
            return;
        }

        const nuevoContacto = {
            name: name,
            phone: phone,
            email: email,
            address: address
        };

        if (!actions) return;

        let exito = false;
        if (id) {
            exito = await actions.editarContacto(id, nuevoContacto);
        } else {
            exito = await actions.crearContacto(nuevoContacto);
        }

        if (exito) {
            navigate("/");
        } else {
            alert("Hubo un problema al guardar el contacto. Inténtalo de nuevo.");
        }
    };

    return (
        <div className="container mt-5">
            <h1 className="text-center mb-4">
                {id ? "Editar Contacto" : "Añadir un Nuevo Contacto"}
            </h1>
            <form onSubmit={guardarContacto} className="mx-auto" style={{ maxWidth: "600px" }}>
                <div className="mb-3">
                    <label className="form-label font-weight-bold">Nombre Completo</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Nombre Completo"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label font-weight-bold">Correo Electrónico</label>
                    <input
                        type="email"
                        className="form-control"
                        placeholder="Introduce el email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label font-weight-bold">Teléfono</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Introduce el teléfono"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label font-weight-bold">Dirección</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Introduce la dirección"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                    />
                </div>
                <div className="d-grid gap-2">
                    <button type="submit" className="btn btn-primary btn-block">
                        Guardar
                    </button>
                    <button type="button" className="btn btn-link text-center" onClick={() => navigate("/")}>
                        o volver a contactos
                    </button>
                </div>
            </form>
        </div>
    );
};