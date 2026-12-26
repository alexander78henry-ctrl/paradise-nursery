
import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectCartItems, selectCartQuantity } from './CartSlice';

// Plant products
const plants = [
  // Indoor foliage
  {
    id: 1,
    name: 'Monstera Deliciosa',
    category: 'Indoor Foliage',
    price: 45,
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500'
  },
  {
    id: 2,
    name: 'Snake Plant',
    category: 'Indoor Foliage',
    price: 30,
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=500'
  },
  {
    id: 3,
    name: 'Peace Lily',
    category: 'Indoor Foliage',
    price: 35,
    image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb4?w=500'
  },
  {
    id: 4,
    name: 'Rubber Plant',
    category: 'Indoor Foliage',
    price: 40,
    image: 'https://images.unsplash.com/photo-1509423350716-97f2360af0e4?w=500'
  },
  {
    id: 5,
    name: 'ZZ Plant',
    category: 'Indoor Foliage',
    price: 38,
    image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500'
  },
  {
    id: 6,
    name: 'Pothos',
    category: 'Indoor Foliage',
    price: 25,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500'
  },

  // Succulents and Cacti
  {
    id: 7,
    name: 'Aloe Vera',
    category: 'Succulents and Cacti',
    price: 20,
    image: 'https://images.unsplash.com/photo-1509423350716-97f2360af0e4?w=500&sat=-20'
  },
  {
    id: 8,
    name: 'Echeveria',
    category: 'Succulents and Cacti',
    price: 18,
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=500'
  },
  {
    id: 9,
    name: 'Golden Barrel Cactus',
    category: 'Succulents and Cacti',
    price: 28,
    image: 'https://images.unsplash.com/photo-1509423350716-97f2360af0e4?w=500&blur=1'
  },
  {
    id: 10,
    name: 'Jade Plant',
    category: 'Succulents and Cacti',
    price: 22,
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=500'
  },
  {
    id: 11,
    name: 'Haworthia',
    category: 'Succulents and Cacti',
    price: 19,
    image: 'https://images.unsplash.com/photo-1509423350716-97f2360af0e4?w=500&h=600'
  },
  {
    id: 12,
    name: 'Prickly Pear Cactus',
    category: 'Succulents and Cacti',
    price: 32,
    image: 'https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=500'
  },

  // Flowering Plants
  {
    id: 13,
    name: 'Orchid',
    category: 'Flowering Plants',
    price: 55,
    image: 'https://images.unsplash.com/photo-1567748157439-651aca2ff4d2?w=500'
  },
  {
    id: 14,
    name: 'Anthurium',
    category: 'Flowering Plants',
    price: 48,
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500'
  },
  {
    id: 15,
    name: 'African Violet',
    category: 'Flowering Plants',
    price: 27,
    image: 'https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=500'
  },
  {
    id: 16,
    name: 'Kalanchoe',
    category: 'Flowering Plants',
    price: 24,
    image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500&sat=30'
  },
  {
    id: 17,
    name: 'Bromeliad',
    category: 'Flowering Plants',
    price: 42,
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=500'
  },
  {
    id: 18,
    name: 'Anthurium Red',
    category: 'Flowering Plants',
    price: 50,
    image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500&h=700'
  }
];

// Navigation bar shared with the shopping cart
export function Navbar() {
  const cartQuantity = useSelector(selectCartQuantity);

  return (
    <nav style={styles.navbar}>
      <h2>Paradise Nursery 🌿</h2>

      <div style={styles.navLinks}>
        <Link to="/" style={{ color: 'white' }}>Home</Link>

<Link to="/plants" style={{ color: 'white' }}>Plants</Link>

<Link to="/cart" style={{ color: 'white' }}>
  🛒 Cart ({cartQuantity})
</Link>
      </div>
    </nav>
  );
}

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);

  const categories = [
    'Indoor Foliage',
    'Succulents and Cacti',
    'Flowering Plants'
  ];

  return (
    <div style={styles.page}>
      <Navbar />

      <header style={styles.header}>
        <h1>Our Beautiful Houseplants</h1>
        <p>Bring nature home with Paradise Nursery.</p>
      </header>

      <main id="plants">
        {categories.map((category) => (
          <section key={category} style={styles.category}>
            <h2>{category}</h2>

            <div style={styles.grid}>
              {plants
                .filter((plant) => plant.category === category)
                .map((plant) => {
                  const isAdded = cartItems.some(
                    (item) => item.id === plant.id
                  );

                  return (
                    <div key={plant.id} style={styles.card}>
                      <img
                        src={plant.image}
                        alt={plant.name}
                        style={styles.image}
                      />

                      <h3>{plant.name}</h3>
                      <p>A beautiful addition to your home.</p>
                      <strong>AED {plant.price}</strong>

                      <button
                        style={{
                          ...styles.button,
                          backgroundColor: isAdded
                            ? '#777'
                            : '#2e7d32'
                        }}
                        disabled={isAdded}
                        onClick={() => dispatch(addToCart(plant))}
                      >
                        {isAdded ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#f4f8f1',
    fontFamily: 'Arial, sans-serif'
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '18px 5%',
    backgroundColor: '#1b5e20',
    color: 'white',
    flexWrap: 'wrap',
    gap: '15px'
  },
  navLinks: {
    display: 'flex',
    gap: '25px',
    flexWrap: 'wrap'
  },
  header: {
    textAlign: 'center',
    padding: '40px 15px',
    color: '#24552a'
  },
  category: {
    padding: '20px 5%'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '25px'
  },
  card: {
    backgroundColor: 'white',
    padding: '18px',
    borderRadius: '12px',
    textAlign: 'center',
    boxShadow: '0 3px 10px rgba(0,0,0,0.1)'
  },
  image: {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
    borderRadius: '8px'
  },
  button: {
    width: '100%',
    padding: '12px',
    marginTop: '15px',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
  }
};

export default ProductList;
