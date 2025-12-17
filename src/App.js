import React from 'react';
import Header from './components/Header';
import Content from './components/Content';
import Image from './components/Image';
import GoodsCard from './components/GoodsCard';

// Дані для галереї товарів
const goods = [
    { id: 1, name: "Apple", price: 25, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Red_Apple.jpg/1200px-Red_Apple.jpg" },
    { id: 2, name: "Pear", price: 30, image: "https://upload.wikimedia.org/wikipedia/commons/c/cf/Pears.jpg" },
    { id: 3, name: "Grapes", price: 55, image: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Table_grapes_on_white.jpg" },
    { id: 4, name: "Peach", price: 40, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Autumn_Red_peaches.jpg/1200px-Autumn_Red_peaches.jpg" },
    { id: 5, name: "Banana", price: 35, image: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg" },
    { id: 6, name: "Orange", price: 45, image: "https://upload.wikimedia.org/wikipedia/commons/c/c4/Orange-Fruit-Pieces.jpg" }
];

function App() {
    return (
        <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f4f9', minHeight: '100vh' }}>
            
            {/* ЗАВДАННЯ 1 */}
            <Header />
            <div style={{ maxWidth: '800px', margin: '0 auto', background: 'white', padding: '20px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
                <Content />
                <Image />
            </div>

            {/* ЗАВДАННЯ 2: Галерея */}
            <div style={{ maxWidth: '1000px', margin: '40px auto', textAlign: 'center' }}>
                <h2>Галерея товарів</h2>
                <div style={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    justifyContent: 'center', 
                    gap: '20px' 
                }}>
                    {goods.map(item => (
                        <GoodsCard 
                            key={item.id} 
                            image={item.image} 
                            name={item.name} 
                            price={item.price} 
                        />
                    ))}
                </div>
            </div>

        </div>
    );
}

export default App;