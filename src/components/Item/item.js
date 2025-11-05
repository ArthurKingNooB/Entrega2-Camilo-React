import React from 'react';
import { Link } from 'react-router-dom';
import './Item.css';

const Item = ({ id, name, price, category, pictureUrl }) => {
    return (
        <div className="item-card">
            <img src={pictureUrl} alt={name} className="item-image" />
            <h3 className="item-name">{name}</h3>
            <p className="item-price">${price}</p>
            <p className="item-category">{category}</p>
            <Link to={`/item/${id}`} className="detail-button">
                Ver Detalle
            </Link>
        </div>
    );
};

export default Item;