import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../store/CartSlice';
import Navbar from './Navbar';

const categories = [
  {
    name: 'Air Purifiers',
    emoji: '💨',
    plants: [
      {
        name: 'Peace Lily',
        price: 18.99,
        image: 'https://images.unsplash.com/photo-1616428315210-e68a9b8a2e42?w=400&q=80',
        description: 'Elegant white blooms. Thrives in low light and removes toxins.',
      },
      {
        name: 'Spider Plant',
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1598880940952-6a5c33de1f07?w=400&q=80',
        description: 'Nearly impossible to kill. Perfect for beginners and hanging baskets.',
      },
      {
        name: 'Snake Plant',
        price: 21.99,
        image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400&q=80',
        description: 'Sculptural and striking. Converts CO₂ to O₂ even at night.',
      },
      {
        name: 'Boston Fern',
        price: 16.49,
        image: 'https://images.unsplash.com/photo-1603436326446-74b84d45c4c5?w=400&q=80',
        description: 'Lush cascading fronds. A natural humidifier for dry rooms.',
      },
      {
        name: 'Aloe Vera',
        price: 14.99,
        image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400&q=80',
        description: 'Medicinal and ornamental. Soothing gel for burns and skin.',
      },
      {
        name: 'Rubber Plant',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1586694698953-2c6e25b7fa5d?w=400&q=80',
        description: 'Bold, glossy leaves. A dramatic statement for any corner.',
      },
    ],
  },
  {
    name: 'Tropical Beauties',
    emoji: '🌺',
    plants: [
      {
        name: 'Monstera Deliciosa',
        price: 34.99,
        image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&q=80',
        description: 'Iconic split leaves. The ultimate Instagram-worthy houseplant.',
      },
      {
        name: 'Bird of Paradise',
        price: 44.99,
        image: 'https://images.unsplash.com/photo-1599598425947-5202edd56fdb?w=400&q=80',
        description: 'Towering tropical presence. Brilliant orange blooms when mature.',
      },
      {
        name: 'Philodendron',
        price: 19.99,
        image: 'https://images.unsplash.com/photo-1611211232932-da3113c5b960?w=400&q=80',
        description: 'Heart-leaf variety. Fast-growing and wonderfully forgiving.',
      },
      {
        name: 'Pothos Golden',
        price: 11.99,
        image: 'https://images.unsplash.com/photo-1591958911259-bee2173bdad2?w=400&q=80',
        description: 'Cascading vines with golden variegation. Great for shelves.',
      },
      {
        name: 'Anthurium',
        price: 27.99,
        image: 'https://images.unsplash.com/photo-1595229106437-24a3ba84bb20?w=400&q=80',
        description: 'Waxy scarlet spathes that last for months. Dazzling colour.',
      },
      {
        name: 'Calathea Orbifolia',
        price: 31.99,
        image: 'https://images.unsplash.com/photo-1620803366004-119b57f54cd6?w=400&q=80',
        description: 'Silver-striped leaves that fold at dusk. A living work of art.',
      },
    ],
  },
  {
    name: 'Succulents & Cacti',
    emoji: '🌵',
    plants: [
      {
        name: 'Echeveria Elegans',
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&q=80',
        description: 'Rosette-shaped with powdery blue-green leaves. Drought tolerant.',
      },
      {
        name: 'Jade Plant',
        price: 13.99,
        image: 'https://images.unsplash.com/photo-1613564689440-ed9c5fee3b92?w=400&q=80',
        description: 'A traditional good-luck plant. Lives for decades with care.',
      },
      {
        name: 'Barrel Cactus',
        price: 17.99,
        image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400&q=80',
        description: 'Bold cylindrical form. Extremely low-maintenance and long-lived.',
      },
      {
        name: 'Haworthia',
        price: 9.99,
        image: 'https://images.unsplash.com/photo-1509479200622-4503f27f12ef?w=400&q=80',
        description: 'Compact zebra-striped rosette. Thrives in lower light than most.',
      },
      {
        name: 'String of Pearls',
        price: 15.99,
        image: 'https://images.unsplash.com/photo-1616273993929-43d8b6c21c89?w=400&q=80',
        description: 'Cascading beaded vines. Truly one of nature\'s curiosities.',
      },
      {
        name: 'Christmas Cactus',
        price: 12.49,
        image: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=400&q=80',
        description: 'Vivid blooms in winter when everything else is dormant.',
      },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [addedItems, setAddedItems] = useState({});

  const isInCart = (name) => cartItems.some(item => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedItems(prev => ({ ...prev, [plant.name]: true }));
  };

  return (
    <div className="product-page">
      <Navbar />
      <div className="product-hero">
        <h1>Our Plant Collection</h1>
        <p>Every plant is selected for indoor happiness — browse by category below.</p>
      </div>

      {categories.map(category => (
        <section key={category.name} className="category-section">
          <div className="category-label">
            <h2>{category.emoji} {category.name}</h2>
          </div>
          <div className="plant-grid">
            {category.plants.map(plant => {
              const added = addedItems[plant.name] || isInCart(plant.name);
              return (
                <div key={plant.name} className="plant-card">
                  <img src={plant.image} alt={plant.name} loading="lazy" />
                  <div className="plant-card-body">
                    <p className="plant-name">{plant.name}</p>
                    <p className="plant-description">{plant.description}</p>
                    <p className="plant-price">${plant.price.toFixed(2)}</p>
                    <button
                      className="btn-add-cart"
                      onClick={() => handleAddToCart(plant)}
                      disabled={added}
                    >
                      {added ? '✓ Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
