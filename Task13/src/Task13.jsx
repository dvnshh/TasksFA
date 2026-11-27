import "./Task13.css";

// Reusable ProductCard component: receives data through props
function ProductCard({ image, title, description, price }) {
  return (
    <div className="product-card">
      <img src={image} alt={title} />
      <div className="product-info">
        <h3>{title}</h3>
        <p>{description}</p>
        <span className="price">₹{price}</span>
        <button onClick={() => alert(title + " added to cart!")}>Add to Cart</button>
      </div>
    </div>
  );
}

// Data for different products
const products = [
  {
    id: 1,
    image: "https://picsum.photos/id/1/400/300",
    title: "Laptop",
    description: "Lightweight laptop with fast performance, ideal for students.",
    price: 55000,
  },
  {
    id: 2,
    image: "https://picsum.photos/id/3/400/300",
    title: "Smartphone",
    description: "Latest smartphone with a great camera and long battery life.",
    price: 20000,
  },
  {
    id: 3,
    image: "https://picsum.photos/id/119/400/300",
    title: "Headphones",
    description: "Noise-cancelling wireless headphones with deep bass.",
    price: 3500,
  },
  {
    id: 4,
    image: "https://picsum.photos/id/160/400/300",
    title: "Camera",
    description: "Compact digital camera for sharp photos and 4K video.",
    price: 32000,
  },
];

// Render multiple instances of the same component
export default function Task13() {
  return (
    <>
      <h1>Our Products</h1>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            title={product.title}
            description={product.description}
            price={product.price}
          />
        ))}
      </div>
    </>
  );
}
