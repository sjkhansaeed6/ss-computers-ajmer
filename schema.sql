-- Database Schema for SS Computers Ajmer
CREATE DATABASE IF NOT EXISTS ss_computers_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ss_computers_db;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category ENUM('Laptop', 'Desktop', 'Accessory', 'Component', 'Printer', 'Networking') NOT NULL DEFAULT 'Laptop',
    brand VARCHAR(100) NOT NULL,
    title VARCHAR(255) NOT NULL,
    specs TEXT NOT NULL,
    condition_type ENUM('Brand New', 'Refurbished', 'Open Box') NOT NULL DEFAULT 'Refurbished',
    mrp DECIMAL(10, 2) NOT NULL,
    selling_price DECIMAL(10, 2) NOT NULL,
    stock_qty INT NOT NULL DEFAULT 1,
    image_url VARCHAR(500) DEFAULT 'assets/img/default-product.png',
    is_featured TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS inquiries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(150) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    product_id INT NULL,
    message TEXT,
    status ENUM('New', 'Contacted', 'Closed') DEFAULT 'New',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Sample Inventory (Computer & Refurbished Hardware Store Catalog)
INSERT INTO products (category, brand, title, specs, condition_type, mrp, selling_price, stock_qty, image_url, is_featured) VALUES
('Laptop', 'Dell', 'Dell Latitude 5420 Business Laptop', 'Intel Core i5 11th Gen | 16GB DDR4 RAM | 512GB NVMe SSD | 14" FHD Anti-Glare | Windows 11 Pro', 'Refurbished', 52000.00, 24500.00, 8, 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80', 1),
('Laptop', 'HP', 'HP EliteBook 840 G8', 'Intel Core i7 11th Gen | 16GB RAM | 512GB SSD | Backlit Keyboard | Fingerprint | Metal Body', 'Refurbished', 68000.00, 29900.00, 5, 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80', 1),
('Laptop', 'Lenovo', 'Lenovo ThinkPad T14 Gen 2', 'AMD Ryzen 5 Pro 5650U | 16GB RAM | 256GB NVMe SSD | 14" IPS Display | Military-Grade Build', 'Refurbished', 55000.00, 23500.00, 10, 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80', 1),
('Laptop', 'Apple', 'Apple MacBook Air M1 (2020)', 'Apple M1 Chip (8-Core CPU) | 8GB Unified RAM | 256GB SSD | 13.3" Retina Display | Space Grey', 'Refurbished', 82900.00, 44500.00, 3, 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=600&q=80', 1),
('Desktop', 'HP', 'HP ProDesk 600 G6 Tiny Mini PC', 'Intel Core i5 10th Gen | 8GB RAM | 256GB NVMe SSD | Ultra-Compact Form Factor | Wi-Fi + BT', 'Refurbished', 34000.00, 14800.00, 12, 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80', 0),
('Desktop', 'Custom Build', 'SS Ryzen 5 Office & Tally Workstation', 'AMD Ryzen 5 5600G | 16GB DDR4 | 500GB NVMe | 22" Full HD IPS Monitor + Keyboard & Mouse Combo', 'Brand New', 38500.00, 31999.00, 6, 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=600&q=80', 1),
('Component', 'Crucial', 'Crucial P3 500GB PCIe M.2 2280 NVMe SSD', 'Read speeds up to 3500MB/s | 5-Year Manufacturer Warranty | Ideal for Laptop/PC Upgrade', 'Brand New', 4500.00, 2950.00, 25, 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=600&q=80', 0),
('Accessory', 'Logitech', 'Logitech MK270r Wireless Keyboard & Mouse', '2.4GHz Nano Receiver | Spill-Resistant Design | 36-Month Keyboard Battery Life', 'Brand New', 2195.00, 1450.00, 18, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80', 0);
