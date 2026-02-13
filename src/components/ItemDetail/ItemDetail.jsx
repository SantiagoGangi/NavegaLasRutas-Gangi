import { useContext, useState } from 'react'
import ItemCount from '../ItemCount/ItemCount'
import { Link } from 'react-router-dom'
import { CartContext } from '../../context/CartContext'

const ItemDetail = ({ id, name, img, category, description, price, stock }) => {
    const [quantityAdded, setQuantityAdded] = useState(0)
    const { addItem } = useContext(CartContext)

    const handleOnAdd = (quantity) => {
        setQuantityAdded(quantity)
        const item = { id, name, price }
        addItem(item, quantity)
    }

    return (
        <article className="DetailCard">
            <img src={img} alt={name} className="DetailImg" />
            
            <section className="DetailContent">
                <h2>{name}</h2>
                <p className="Info">Categoría: {category}</p>
                <p className="Info">{description}</p>
                <p className="Price">${price}</p>
                
                <div className="DetailActions">
                    {
                        quantityAdded > 0 ? (
                            <div style={{display: 'flex', gap: '10px'}}>
                                <Link to='/' className='Button' style={{backgroundColor: '#64748b'}}>Seguir comprando</Link>
                                <Link to='/cart' className='Button'>Terminar compra</Link>
                            </div>
                        ) : (
                            <ItemCount initial={1} stock={stock} onAdd={handleOnAdd} />
                        )
                    }
                </div>
            </section>
        </article>
    )
}

export default ItemDetail