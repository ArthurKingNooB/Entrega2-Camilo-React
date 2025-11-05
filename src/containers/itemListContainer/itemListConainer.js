import React, { useState, useEffect } from 'react';
import ItemList from '../../components/itemList/itemList';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { getProducts } from '../../data/products'; 
import { useParams } from 'react-router-dom';

const ItemListContainer = ({ greeting }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { categoryId } = useParams(); 

    useEffect(() => {
        setLoading(true); 
        getProducts(categoryId)
            .then(response => {
                setProducts(response);
            })
            .catch(error => {
                console.error("Error cargando productos:", error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [categoryId]); 

    return (
        <div className="item-list-container">
            <h1>{greeting}</h1>
            {loading ? (
                <LoadingSpinner />
            ) : (
                <ItemList products={products} />
            )}
        </div>
    );
};

export default ItemListContainer;