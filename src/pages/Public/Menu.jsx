import React, { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Search, Filter, Grid, List } from 'lucide-react'
import { productService } from '../../services/products'
import { useCart } from '../../hooks/useCart'
import Button from '../../components/UI/Button'
import toast from 'react-hot-toast'

const Menu = () => {
  const [searchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState('grid')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const { addItem } = useCart()

  const searchQuery = searchParams.get('search') || ''

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const [productsData, categoriesData] = await Promise.all([
          productService.getProducts(),
          productService.getCategories()
        ])
        
        setProducts(productsData)
        setCategories(categoriesData)
      } catch (error) {
        toast.error('Lỗi khi tải dữ liệu')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.categoryId === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'name':
        return a.name.localeCompare(b.name)
      default:
        return 0
    }
  })

  const handleAddToCart = (product) => {
    addItem(product)
    toast.success(`Đã thêm ${product.name} vào giỏ hàng!`)
  }

  if (loading) {
    return (
      <div className="container py-8">
        <div className="grid md:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="bg-gray-300 h-48 rounded-lg mb-4"></div>
              <div className="h-4 bg-gray-300 rounded mb-2"></div>
              <div className="h-4 bg-gray-300 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Thực Đơn</h1>
          <p className="text-gray-600">
            {searchQuery ? `Kết quả tìm kiếm cho "${searchQuery}"` : 'Khám phá các món ăn đa dạng'}
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          {/* View Mode Toggle */}
          <div className="flex border border-gray-300 rounded-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-gray-600'}`}
            >
              <Grid size={20} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-primary text-white' : 'text-gray-600'}`}
            >
              <List size={20} />
            </button>
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="name">Sắp xếp theo tên</option>
            <option value="price-low">Giá thấp đến cao</option>
            <option value="price-high">Giá cao đến thấp</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="md:col-span-1">
          <div className="card sticky top-24">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Filter size={20} />
              Danh Mục
            </h3>
            
            <div className="space-y-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                  selectedCategory === 'all' ? 'bg-primary text-white' : 'hover:bg-gray-100'
                }`}
              >
                Tất Cả
              </button>
              
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    selectedCategory === category.id ? 'bg-primary text-white' : 'hover:bg-gray-100'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="md:col-span-3">
          {sortedProducts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search size={64} className="mx-auto" />
              </div>
              <h3 className="text-xl font-bold mb-2">Không tìm thấy sản phẩm</h3>
              <p className="text-gray-600 mb-4">
                {searchQuery ? `Không có kết quả cho "${searchQuery}"` : 'Danh mục này hiện chưa có sản phẩm'}
              </p>
              <Button onClick={() => setSelectedCategory('all')}>
                Xem tất cả sản phẩm
              </Button>
            </div>
          ) : (
            <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
              {sortedProducts.map(product => (
                <div key={product.id} className={`card group ${viewMode === 'list' ? 'flex gap-4' : ''}`}>
                  <div className={`relative overflow-hidden rounded-lg ${viewMode === 'list' ? 'w-32 h-32 flex-shrink-0' : 'mb-4'}`}>
                    <img 
                      src={product.imageUrl} 
                      alt={product.name}
                      className={`w-full object-cover group-hover:scale-110 transition-transform duration-300 ${
                        viewMode === 'list' ? 'h-32' : 'h-48'
                      }`}
                    />
                    {product.isNew && (
                      <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs">
                        Mới
                      </div>
                    )}
                  </div>
                  
                  <div className={viewMode === 'list' ? 'flex-1' : ''}>
                    <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                    <p className="text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-primary">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                      </span>
                      
                      <div className="flex items-center gap-2">
                        <Link to={`/product/${product.id}`}>
                          <Button variant="outline" size="small">
                            Chi tiết
                          </Button>
                        </Link>
                        <Button 
                          size="small" 
                          onClick={() => handleAddToCart(product)}
                        >
                          Thêm
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Menu