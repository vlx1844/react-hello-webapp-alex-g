import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Contact } from "./pages/Contact";
import { AddContact } from "./pages/AddContact";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import mainContext, { storeReducer, initialStore } from "./store.js";

// Creamos el contexto global
export const Context = React.createContext(null);

const Layout = () => {
    // Inicializamos el estado global único de la aplicación
    const [state, setState] = useState(() => initialStore());
    
    // Usamos useRef para mantener las acciones estables y evitar bucles infinitos
    const actionsRef = useRef({});

    // Sincronizamos las funciones internas con el objeto contenedor de acciones
    if (Object.keys(actionsRef.current).length === 0) {
        const setStore = (action) => {
            setState(prevState => storeReducer(prevState, action));
        };
        const getStore = () => state;
        const getActions = () => actionsRef.current;

        const contextualizedStore = mainContext({ getStore, getActions, setStore });
        actionsRef.current = contextualizedStore.actions;
    }

    return (
        <Context.Provider value={{ store: state, actions: actionsRef.current }}>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Contact />} />
                    <Route path="/add" element={<AddContact />} />
                    <Route path="/edit/:id" element={<AddContact />} />
                    <Route path="*" element={<h1 className="p-5 text-center">404 - Not Found</h1>} />
                </Routes>
                <Footer />
            </BrowserRouter>
        </Context.Provider>
    );
};

export default Layout;