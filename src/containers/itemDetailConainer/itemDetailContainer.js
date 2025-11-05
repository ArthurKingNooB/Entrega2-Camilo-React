import React, { useState, useEffect } from 'react';
import ItemCount from '../../components/itemCount/itemCount';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { getProductById } from '../../data/products'; // Simulación de API
import { useParams } from 'react-router-dom';
import './ItemDetailContainer.css'; // Asegúrate de crear este CSS

const ItemDetailContainer = () => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { itemId } = useParams(); // Lee el ID del producto de la URL

    useEffect(() => {
        setLoading(true);
        getProductById(itemId)
            .then(response => {
                setProduct(response);
            })
            .catch(error => {
                console.error("Error cargando el producto:", error);
                setProduct(null); // Asegura que no se muestre información incorrecta
            })
            .finally(() => {
                setLoading(false);
            });
    }, [itemId]); // **Importante:** itemId en el array de dependencias

    const handleOnAdd = (quantity) => {
        console.log(`Se agregaron ${quantity} unidades de ${product.name}`);
        // Aquí podrías agregar lógica para añadir al carrito real
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    if (!product) {
        return <h2 className="error-message">Producto no encontrado.</h2>;
    }

    return (
        <div className="item-detail-container">
            <div className="item-detail-card">
                <img src={product.pictureUrl} alt={product.name} className="item-detail-image" />
                <div className="item-detail-info">
                    <h2 className="item-detail-name">{product.name}</h2>
                    <p className="item-detail-description">{product.description}</p>
                    <p className="item-detail-price">${product.price}</p>
                    <p className="item-detail-category">Categoría: {product.category}</p>
                    <ItemCount stock={10} initial={1} onAdd={handleOnAdd} /> {/* Asumiendo un stock de 10 */}
                </div>
            </div>
        </div>
    );
};

export default ItemDetailContainer;