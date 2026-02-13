import { useContext } from 'react'
import { CartContext } from '../../context/CartContext'
import { Link } from 'react-router-dom'

const Cart = () => {
    const { cart, clearCart, totalQuantity, total } = useContext(CartContext)

    if(totalQuantity === 0) {
        return (
            <div className="CartContainer" style={{textAlign: 'center'}}>
                <h1>No hay items en el carrito</h1>
                <Link to='/' className='Button'>Volver a la tienda</Link>
            </div>
        )
    }

    return (
        <div className="CartContainer">
            <h1>Tu Carrito</h1>
            <div>
                {cart.map(p => (
                    <div key={p.id} className="CartItem">
                        <div style={{flex: 1}}>
                            <h3>{p.name}</h3>
                            <small>Precio u.: ${p.price}</small>
                        </div>
                        <div style={{display: 'flex', gap: '20px', alignItems: 'center'}}>
                            <p>Cant: <strong>{p.quantity}</strong></p>
                            <p>Subtotal: <strong>${p.price * p.quantity}</strong></p>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="CartTotal">
                <span>Total: ${total}</span>
            </div>

            <div className="CartActions">
                <button onClick={() => clearCart()} className="Button Danger">Limpiar Carrito</button>
                <Link to='/checkout' className='Button'>Finalizar Compra</Link>
            </div>
        </div>
    )
}

export default Cart