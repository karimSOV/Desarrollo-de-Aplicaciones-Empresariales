import { Link } from 'react-router-dom'
import Button from '../Button/Button.jsx'
import './ProductCard.css'

// 12.5 -> "S/ 12.50"
function formatPrice(price) {
  return Number(price).toLocaleString('es-PE', { style: 'currency', currency: 'PEN' })
}

// One product of the store: image, category, name, price and stock.
// It does not delete by itself: it tells the page through onDelete.
function ProductCard({ product, onDelete }) {
  return (
    <article className="product-card">
      <div className="product-card-image">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <span className="product-card-noimage">Sin imagen</span>
        )}
        <span className="product-card-category">{product.category.name}</span>
      </div>
      <div className="product-card-body">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-description">{product.description}</p>
        <div className="product-card-footer">
          <span className="product-card-price">{formatPrice(product.price)}</span>
          <span className="product-card-stock">{product.stock} en stock</span>
        </div>
        <div className="product-card-actions">
          <Link className="button button-soft" to={`/tienda/${product.id}/editar`}>
            Editar
          </Link>
          <Button variant="danger" onClick={() => onDelete(product)}>
            Eliminar
          </Button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
