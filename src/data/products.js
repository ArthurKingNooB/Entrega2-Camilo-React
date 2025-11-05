const products = [
    {
        id: '1',
        name: 'Camiseta de Algodón',
        price: 25.99,
        category: 'ropa',
        description: 'Camiseta suave 100% algodón, ideal para el día a día.',
        pictureUrl: 'https://via.placeholder.com/200/FF0000/FFFFFF?text=Camiseta+Roja'
    },
    {
        id: '2',
        name: 'Pantalón Vaquero',
        price: 49.99,
        category: 'ropa',
        description: 'Pantalón vaquero clásico de corte recto, duradero y cómodo.',
        pictureUrl: 'https://via.placeholder.com/200/0000FF/FFFFFF?text=Pantalón+Azul'
    },
    {
        id: '3',
        name: 'Zapatillas Deportivas',
        price: 79.99,
        category: 'calzado',
        description: 'Zapatillas ligeras y cómodas para correr o entrenar.',
        pictureUrl: 'https://via.placeholder.com/200/00FF00/FFFFFF?text=Zapatillas+Verdes'
    },
    {
        id: '4',
        name: 'Reloj Inteligente',
        price: 199.99,
        category: 'electronica',
        description: 'Reloj con monitor de actividad, notificaciones y GPS.',
        pictureUrl: 'https://via.placeholder.com/200/FFFF00/000000?text=Reloj+Smart'
    },
    {
        id: '5',
        name: 'Auriculares Inalámbricos',
        price: 89.99,
        category: 'electronica',
        description: 'Sonido de alta calidad y cancelación de ruido activa.',
        pictureUrl: 'https://via.placeholder.com/200/FFA500/FFFFFF?text=Auriculares'
    },
    {
        id: '6',
        name: 'Sudadera con Capucha',
        price: 35.50,
        category: 'ropa',
        description: 'Sudadera abrigada y suave, perfecta para el invierno.',
        pictureUrl: 'https://via.placeholder.com/200/800080/FFFFFF?text=Sudadera+Morada'
    },
    {
        id: '7',
        name: 'Sandalias de Verano',
        price: 29.99,
        category: 'calzado',
        description: 'Sandalias cómodas y frescas, ideales para la playa.',
        pictureUrl: 'https://via.placeholder.com/200/FFC0CB/000000?text=Sandalias+Rosa'
    },
    {
        id: '8',
        name: 'Laptop Ultrabook',
        price: 1200.00,
        category: 'electronica',
        description: 'Laptop ligera y potente para trabajo y estudio.',
        pictureUrl: 'https://via.placeholder.com/200/A9A9A9/FFFFFF?text=Laptop+Gris'
    }
];

export const getProducts = (categoryId) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (categoryId) {
                resolve(products.filter(prod => prod.category === categoryId));
            } else {
                resolve(products);
            }
        }, 1000); 
    });
};

export const getProductById = (id) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(products.find(prod => prod.id === id));
        }, 1000);
    });
};