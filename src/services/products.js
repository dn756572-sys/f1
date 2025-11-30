import api from './api'

// Mock data for development
const mockProducts = [
  {
    id: '1',
    name: 'Pizza Margherita',
    description: 'Pizza phô mai mozzarella thượng hạng với sốt cà chua tươi',
    price: 12.99,
    imageUrl: '/images/products/margherita.jpg',
    category: 'Pizza',
    categoryId: '1',
    rating: 4.5,
    reviewCount: 128,
    preparationTime: 20,
    calories: 850,
    ingredients: 'Bột mì, phô mai mozzarella, sốt cà chua, lá basil',
    allergens: 'Sữa, gluten',
    isAvailable: true,
    isNew: true,
    isFeatured: true,
    stock: 25
  },
  {
    id: '2',
    name: 'Pizza Pepperoni',
    description: 'Pizza với xúc xích pepperoni thơm ngon',
    price: 15.99,
    imageUrl: '/images/products/pepperoni.jpg',
    category: 'Pizza',
    categoryId: '1',
    rating: 4.3,
    reviewCount: 95,
    preparationTime: 25,
    calories: 950,
    ingredients: 'Bột mì, pepperoni, phô mai, sốt cà chua',
    allergens: 'Sữa, gluten, thịt lợn',
    isAvailable: true,
    isNew: false,
    isFeatured: true,
    stock: 18
  },
  {
    id: '3',
    name: 'Burger Bò Phô Mai',
    description: 'Burger bò với phô mai tan chảy và rau sốt tươi',
    price: 8.99,
    imageUrl: '/images/products/cheeseburger.jpg',
    category: 'Burgers',
    categoryId: '2',
    rating: 4.7,
    reviewCount: 203,
    preparationTime: 15,
    calories: 650,
    ingredients: 'Thịt bò, phô mai, bánh burger, rau sốt',
    allergens: 'Sữa, gluten',
    isAvailable: true,
    isNew: true,
    isFeatured: false,
    stock: 30
  },
  {
    id: '4',
    name: 'Phở Bò',
    description: 'Phở bò truyền thống Việt Nam',
    price: 5.99,
    imageUrl: '/images/products/pho-bo.jpg',
    category: 'Món Việt',
    categoryId: '3',
    rating: 4.8,
    reviewCount: 156,
    preparationTime: 10,
    calories: 450,
    ingredients: 'Bánh phở, thịt bò, hành, rau thơm',
    allergens: 'None',
    isAvailable: true,
    isNew: false,
    isFeatured: true,
    stock: 40
  },
  {
    id: '5',
    name: 'Bánh Mì Thịt',
    description: 'Bánh mì Việt Nam với thịt nguội và rau sốt',
    price: 3.99,
    imageUrl: '/images/products/banh-mi.jpg',
    category: 'Món Việt',
    categoryId: '3',
    rating: 4.6,
    reviewCount: 89,
    preparationTime: 5,
    calories: 350,
    ingredients: 'Bánh mì, thịt nguội, rau sốt, pate',
    allergens: 'Gluten',
    isAvailable: true,
    isNew: false,
    isFeatured: false,
    stock: 35
  },
  {
    id: '6',
    name: 'Coca Cola',
    description: 'Nước ngọt Coca Cola',
    price: 1.99,
    imageUrl: '/images/products/coca-cola.jpg',
    category: 'Đồ uống',
    categoryId: '4',
    rating: 4.2,
    reviewCount: 67,
    preparationTime: 1,
    calories: 150,
    ingredients: 'Nước, đường, gas',
    allergens: 'None',
    isAvailable: true,
    isNew: false,
    isFeatured: false,
    stock: 100
  }
]

const mockCategories = [
  { id: '1', name: 'Pizza', description: 'Pizza Ý thơm ngon', imageUrl: '/images/categories/pizza.jpg' },
  { id: '2', name: 'Burgers', description: 'Burger phương Tây', imageUrl: '/images/categories/burgers.jpg' },
  { id: '3', name: 'Món Việt', description: 'Ẩm thực Việt Nam', imageUrl: '/images/categories/vietnamese.jpg' },
  { id: '4', name: 'Đồ uống', description: 'Nước giải khát', imageUrl: '/images/categories/drinks.jpg' }
]

export const productService = {
  async getProducts() {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockProducts)
      }, 500)
    })
  },

  async getProductById(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const product = mockProducts.find(p => p.id === id)
        if (product) {
          resolve(product)
        } else {
          reject(new Error('Product not found'))
        }
      }, 300)
    })
  },

  async getFeaturedProducts() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockProducts.filter(product => product.isFeatured))
      }, 400)
    })
  },

  async getCategories() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockCategories)
      }, 300)
    })
  },

  async getRelatedProducts(productId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const product = mockProducts.find(p => p.id === productId)
        if (product) {
          const related = mockProducts
            .filter(p => p.id !== productId && p.categoryId === product.categoryId)
            .slice(0, 4)
          resolve(related)
        } else {
          resolve([])
        }
      }, 400)
    })
  },

  async searchProducts(query) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const results = mockProducts.filter(product =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.description.toLowerCase().includes(query.toLowerCase()) ||
          product.category.toLowerCase().includes(query.toLowerCase())
        )
        resolve(results)
      }, 300)
    })
  },

  async getProductsByCategory(categoryId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const results = mockProducts.filter(product => product.categoryId === categoryId)
        resolve(results)
      }, 300)
    })
  }
}