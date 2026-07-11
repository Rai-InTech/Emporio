-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;

-- Drop tables if they exist to start fresh
DROP TABLE IF EXISTS cart;
DROP TABLE IF EXISTS products;

-- Create Products table
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(100) NOT NULL,
    image VARCHAR(255) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Cart table (using a generic session_id for this implementation as there is no auth)
CREATE TABLE cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    session_id VARCHAR(255) NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Insert 12 sample products
INSERT INTO products (name, description, price, category, image, stock) VALUES
('Minimalist Watch', 'A sleek, modern watch with a genuine leather strap and stainless steel dial. Perfect for everyday wear.', 129.99, 'Accessories', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 50),
('Premium Wireless Headphones', 'Experience crystal clear sound with our noise-cancelling over-ear wireless headphones.', 249.50, 'Electronics', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 30),
('Leather Weekend Bag', 'Durable, stylish leather duffel bag for your weekend getaways.', 189.00, 'Travel', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 20),
('Classic Aviator Sunglasses', 'Protect your eyes in style with these timeless polarized aviator sunglasses.', 85.00, 'Accessories', 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 100),
('Smart Fitness Tracker', 'Track your steps, heart rate, and sleep with this lightweight, waterproof fitness band.', 59.99, 'Electronics', 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 75),
('Canvas Low-Top Sneakers', 'Comfortable and versatile canvas sneakers for a casual everyday look.', 45.00, 'Footwear', 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 150),
('Organic Cotton T-Shirt', 'Ultra-soft, eco-friendly organic cotton t-shirt available in multiple colors.', 25.00, 'Apparel', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 200),
('Ceramic Coffee Mug', 'Handcrafted ceramic mug with a unique glaze finish.', 18.50, 'Home', 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 60),
('Aluminum Water Bottle', 'Keep your drinks cold for 24 hours with this insulated aluminum water bottle.', 32.00, 'Accessories', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 120),
('Mechanical Gaming Keyboard', 'RGB backlit mechanical keyboard with tactile switches for the ultimate gaming experience.', 105.00, 'Electronics', 'https://images.unsplash.com/photo-1595225476474-87563907a212?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 45),
('Vintage Film Camera', 'Restored 35mm film camera for photography enthusiasts.', 350.00, 'Photography', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 5),
('Aromatherapy Diffuser', 'Ultrasonic essential oil diffuser with ambient LED lighting.', 42.00, 'Home', 'https://images.unsplash.com/photo-1602928321679-560bb453f190?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 85);
