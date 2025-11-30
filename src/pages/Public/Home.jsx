import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Star, Clock, Shield, Truck } from 'lucide-react'
import { productService } from '../../services/products'
import Button from '../../components/UI/Button'

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadFeaturedProducts = async () => {
      try {
        const products = await productService.getFeaturedProducts()
        setFeaturedProducts(products)
      } catch (error) {
        console.error('Error loading featured products:', error)
      } finally {
        setLoading(false)
      }
    }

    loadFeaturedProducts()
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-20">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Thức ăn ngon 
                <span className="block text-yellow-300">Giao tận nhà</span>
              </h1>
              <p className="text-xl mb-8 opacity-90">
                Khám phá hàng ngàn món ăn đa dạng từ các nhà hàng uy tín. 
                Giao hàng nhanh chóng trong 30 phút.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/menu">
                  <Button size="large" className="bg-white text-primary hover:bg-gray-100">
                    Đặt ngay
                  </Button>
                </Link>
                <Button variant="outline" size="large" className="border-white text-white hover:bg-white hover:text-primary">
                  Xem thực đơn
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/images/hero-food.png" 
                alt="Delicious Food"
                className="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute -bottom-4 -left-4 bg-white text-gray-800 p-4 rounded-xl shadow-lg">
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-400 fill-current" size={20} />
                  <span className="font-bold">4.8</span>
                  <span className="text-sm">(10k+ đánh giá)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-primary" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Giao hàng nhanh</h3>
              <p className="text-gray-600">Giao hàng trong 30 phút với đơn hàng đầu tiên</p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-primary" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">An toàn thực phẩm</h3>
              <p className="text-gray-600">Đảm bảo vệ sinh an toàn thực phẩm 100%</p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-primary" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Miễn phí vận chuyển</h3>
              <p className="text-gray-600">Miễn phí giao hàng cho đơn từ 150.000đ</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Món ăn nổi bật</h2>
            <p className="text-gray-600 text-lg">Khám phá những món ăn được yêu thích nhất</p>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="bg-gray-300 h-48 rounded-lg mb-4"></div>
                  <div className="h-4 bg-gray-300 rounded mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {featuredProducts.map(product => (
                <div key={product.id} className="card group">
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <img 
                      src={product.imageUrl} 
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-primary text-white px-2 py-1 rounded-full text-sm">
                      {product.category}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                    </span>
                    <Link to={`/product/${product.id}`}>
                      <Button size="small">Đặt ngay</Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-8">
            <Link to="/menu">
              <Button variant="outline" size="large">
                Xem tất cả món ăn
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home