import { useState, useEffect } from 'react'
import { productService } from '../services/products'
import toast from 'react-hot-toast'

export const useProducts = (categoryId = null) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadProducts()
  }, [categoryId])

  const loadProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      let productsData
      
      if (categoryId) {
        productsData = await productService.getProductsByCategory(categoryId)
      } else {
        productsData = await productService.getProducts()
      }
      
      setProducts(productsData)
    } catch (err) {
      setError('Failed to load products')
      toast.error('Lỗi khi tải sản phẩm')
    } finally {
      setLoading(false)
    }
  }

  const searchProducts = async (query) => {
    try {
      setLoading(true)
      const results = await productService.searchProducts(query)
      setProducts(results)
    } catch (err) {
      setError('Failed to search products')
      toast.error('Lỗi khi tìm kiếm sản phẩm')
    } finally {
      setLoading(false)
    }
  }

  return {
    products,
    loading,
    error,
    refetch: loadProducts,
    searchProducts
  }
}