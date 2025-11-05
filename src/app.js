import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/navBar/navBar';
import ItemListContainer from './containers/ItemListContainer/ItemListContainer';
import ItemDetailContainer from './containers/ItemDetailContainer/ItemDetailContainer';
import './App.css';

const App = () => {
    return (
        <div className="App">
            <BrowserRouter>
                <NavBar />
                <Routes>
                    <Route path="/" element={<ItemListContainer greeting="¡Bienvenido a nuestra tienda online!" />} />
                    <Route path="/category/:categoryId" element={<ItemListContainer greeting="Productos por Categoría" />} />
                    <Route path="/item/:itemId" element={<ItemDetailContainer />} />
                    <Route path="*" element={<h1 className="not-found">404 NOT FOUND</h1>} /> {/* Ruta 404 */}
                </Routes>
            </BrowserRouter>
        </div>
    );
};

export default App;