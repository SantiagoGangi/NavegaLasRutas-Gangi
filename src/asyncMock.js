const products = [
    {
        id: '1',
        name: 'Iphone 12',
        price: 1000,
        category: 'celular',
        img: 'https://placehold.co/400x400/2563eb/ffffff?text=Iphone+12',
        stock: 25,
        description: 'El clásico de Apple con diseño renovado.'
    },
    {
        id: '2',
        name: 'Samsung S21',
        price: 800,
        category: 'celular',
        img: 'https://placehold.co/400x400/2563eb/ffffff?text=Samsung+S21',
        stock: 10,
        description: 'Potencia Android en tu bolsillo.'
    },
    {
        id: '3',
        name: 'Ipad 8va gen',
        price: 1200,
        category: 'tablet',
        img: 'https://placehold.co/400x400/2563eb/ffffff?text=Ipad+8va',
        stock: 10,
        description: 'Ideal para diseño y productividad.'
    },
    {
        id: '4',
        name: 'Macbook Air M2',
        price: 1500,
        category: 'notebook',
        img: 'https://placehold.co/400x400/2563eb/ffffff?text=Macbook+Air',
        stock: 5,
        description: 'Súper ligera y con chip M2 ultra rápido.'
    },
    {
        id: '5',
        name: 'Lenovo Legion',
        price: 1300,
        category: 'notebook',
        img: 'https://placehold.co/400x400/2563eb/ffffff?text=Lenovo+Legion',
        stock: 8,
        description: 'Para gaming y trabajo pesado.'
    },
    {
        id: '6',
        name: 'HP Pavilion',
        price: 900,
        category: 'notebook',
        img: 'https://placehold.co/400x400/2563eb/ffffff?text=HP+Pavilion',
        stock: 12,
        description: 'Equilibrio perfecto precio-calidad.'
    },
    {
        id: '7',
        name: 'Samsung Tab S8',
        price: 700,
        category: 'tablet',
        img: 'https://placehold.co/400x400/2563eb/ffffff?text=Samsung+Tab',
        stock: 15,
        description: 'La mejor pantalla del mercado.'
    }
]

export const getProducts = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(products)
        }, 500)
    })
}

export const getProductById = (productId) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(products.find(prod => prod.id === productId))
        }, 500)
    })
}

export const getProductsByCategory = (category) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(products.filter(prod => prod.category === category))
        }, 500)
    })
}