import { useContext, useEffect } from 'react'
import { CartContext } from '../../context/CartContext'
import { Link } from 'react-router-dom'

const Checkout = () => {
    const { clearCart } = useContext(CartContext)

    // Al cargar este componente, se vacia el carrito simulando la compra
    useEffect(() => {
        clearCart()
    }, [])

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1 style={{ color: '#10b981', fontSize: '3rem' }}>¡Muchas gracias por tu compra!</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>Tu pedido ha sido procesado con éxito.</p>
            
            <div style={{ fontSize: '5rem', marginBottom: '30px' }}>
                🎉
            </div>

            <Link to='/' className='Button'>Volver al inicio</Link>
        </div>
    )
}

export default Checkout