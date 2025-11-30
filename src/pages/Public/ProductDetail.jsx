import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Star, Clock, Truck, Shield, Plus, Minus } from 'lucide-react'
import { productService } from '../../services/products'
import { useCart } from '../../hooks/useCart'
import Button from '../../components/UI/Button'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [relatedProducts, setRelatedProducts] = useState([])
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const { addItem } = useCart()

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true)
        const [productData, relatedData] = await Promise.all([
          productService.getProductById(id),
          productService.getRelatedProducts(id)
        ])
        setProduct(productData)
        setRelatedProducts(relatedData)
      } catch (error) {
        toast.error('Lỗi khi tải thông tin sản phẩm')
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
  }, [id])

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product)
    }
    toast.success(`Đã thêm ${quantity} ${product.name} vào giỏ hàng!`)
    setQuantity(1)
  }

  if (loading) {
    return (
      <div className="container py-8">
        <div className="grid md:grid-cols-2 gap-8 animate-pulse">
          <div className="bg-gray-300 h-96 rounded-lg"></div>
          <div className="space-y-4">
            <div className="h-8 bg-gray-300 rounded w-3/4"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2"></div>
            <div className="h-6 bg-gray-300 rounded w-1/4"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container py-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Sản phẩm không tồn tại</h2>
        <Link to="/menu">
          <Button>Quay lại thực đơn</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="container py-8">
      {/* Product Details */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Product Image */}
        <div className="relative">
          <img 
            src={product.imageUrl} 
            alt={product.name}
            className="w-full h-96 object-cover rounded-2xl shadow-lg"
          />
          {product.isNew && (
            <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              Mới
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <p className="text-gray-600 text-lg">{product.description}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map(star => (
                <Star 
                  key={star}
                  size={20}
                  className={star <= product.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                />
              ))}
              <span className="ml-2 text-gray-600">({product.reviewCount} đánh giá)</span>
            </div>
          </div>

          {/* Price */}
          <div className="text-3xl font-bold text-primary">
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 py-4">
            <div className="text-center">
              <Clock className="text-primary mx-auto mb-2" size={24} />
              <p className="text-sm text-gray-600">Chuẩn bị</p>
              <p className="font-semibold">{product.preparationTime} phút</p>
            </div>
            <div className="text-center">
              <Truck className="text-primary mx-auto mb-2" size={24} />
              <p className="text-sm text-gray-600">Giao hàng</p>
              <p className="font-semibold">30 phút</p>
            </div>
            <div className="text-center">
              <Shield className="text-primary mx-auto mb-2" size={24} />
              <p className="text-sm text-gray-600">Đảm bảo</p>
              <p className="font-semibold">Chất lượng</p>
            </div>
          </div>

          {/* Ingredients & Allergens */}
          {product.ingredients && (
            <div>
              <h3 className="font-bold mb-2">Thành phần:</h3>
              <p className="text-gray-600">{product.ingredients}</p>
            </div>
          )}

          {product.allergens && (
            <div>
              <h3 className="font-bold mb-2">Chất gây dị ứng:</h3>
              <p className="text-gray-600">{product.allergens}</p>
            </div>
          )}

          {/* Quantity & Add to Cart */}
          <div className="flex items-center gap-4 pt-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
              >
                <Minus size={16} />
              </button>
              <span className="w-12 text-center text-lg font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
              >
                <Plus size={16} />
              </button>
            </div>

            <Button 
              onClick={handleAddToCart}
              className="flex-1"
              size="large"
            >
              Thêm vào giỏ hàng
            </Button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Sản phẩm liên quan</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {relatedProducts.map(relatedProduct => (
              <div key={relatedProduct.id} className="card group">
                <Link to={`/product/${relatedProduct.id}`}>
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <img 
                      src={relatedProduct.imageUrl} 
                      alt={relatedProduct.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-bold mb-2">{relatedProduct.name}</h3>
                  <p className="text-gray-600 mb-3 line-clamp-2 text-sm">{relatedProduct.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(relatedProduct.price)}
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductDetail