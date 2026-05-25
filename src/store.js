export const storeReducer = (state, action) => {
    switch (action.type) {
        case "ACTUALIZAR_CONTACTOS":
            return {
                ...state,
                contactos: action.payload
            };
        default:
            return state;
    }
};

export const initialStore = () => {
    return {
        contactos: [],
        agenda: "alex-garcia-agenda"
    };
};

export const actionCreators = (getStore, getActions, setStore) => {
    const acciones = {
        obtenerContactos: async () => {
            const store = getStore();
            try {
                const respuesta = await fetch(`https://playground.4geeks.com/contact/agendas/${store.agenda}/contacts`);
                
                // Si la agenda no existe (404), procedemos a crearla una sola vez
                if (respuesta.status === 404) {
                    console.log("La agenda no existe. Intentando crear agenda...");
                    await acciones.crearAgenda();
                    return;
                }

                if (!respuesta.ok) throw new Error("Error en la respuesta del servidor");

                const datos = await respuesta.json();
                setStore({
                    type: "ACTUALIZAR_CONTACTOS",
                    payload: datos.contacts || []
                });
            } catch (error) {
                console.error("Error obteniendo contactos:", error);
            }
        },

        crearAgenda: async () => {
            const store = getStore();
            try {
                const respuesta = await fetch(`https://playground.4geeks.com/contact/agendas/${store.agenda}`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" }
                });
                
                if (respuesta.ok || respuesta.status === 201) {
                    console.log("Agenda creada con éxito en el servidor.");
                    // Realizamos una única petición de control una vez creada la agenda
                    const verificar = await fetch(`https://playground.4geeks.com/contact/agendas/${store.agenda}/contacts`);
                    if (verificar.ok) {
                        const datos = await verificar.json();
                        setStore({
                            type: "ACTUALIZAR_CONTACTOS",
                            payload: datos.contacts || []
                        });
                    }
                } else {
                    console.error("El servidor rechazó la creación de la agenda o ya existe.");
                }
            } catch (error) {
                console.error("Error creando la agenda:", error);
            }
        },

        crearContacto: async (contacto) => {
            const store = getStore();
            try {
                const respuesta = await fetch(`https://playground.4geeks.com/contact/agendas/${store.agenda}/contacts`, {
                    method: "POST",
                    body: JSON.stringify(contacto),
                    headers: { "Content-Type": "application/json" }
                });
                if (respuesta.ok) {
                    await acciones.obtenerContactos();
                    return true;
                }
                return false;
            } catch (error) {
                console.error("Error creando contacto:", error);
                return false;
            }
        },

        editarContacto: async (id, contactoEditado) => {
            const store = getStore();
            try {
                const respuesta = await fetch(`https://playground.4geeks.com/contact/agendas/${store.agenda}/contacts/${id}`, {
                    method: "PUT",
                    body: JSON.stringify(contactoEditado),
                    headers: { "Content-Type": "application/json" }
                });
                if (respuesta.ok) {
                    await acciones.obtenerContactos();
                    return true;
                }
                return false;
            } catch (error) {
                console.error("Error editando contacto:", error);
                return false;
            }
        },

        eliminarContacto: async (id) => {
            const store = getStore();
            try {
                const respuesta = await fetch(`https://playground.4geeks.com/contact/agendas/${store.agenda}/contacts/${id}`, {
                    method: "DELETE"
                });
                if (respuesta.ok) {
                    await acciones.obtenerContactos();
                }
            } catch (error) {
                console.error("Error eliminando contacto:", error);
            }
        }
    };

    return acciones;
};

const mainContext = ({ getStore, getActions, setStore }) => {
    return {
        store: initialStore(),
        actions: actionCreators(getStore, getActions, setStore)
    };
};

export default mainContext;