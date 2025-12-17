import React, { useState } from 'react';

function Image() {
    const [width, setWidth] = useState(600); // Початкова ширина
    const [isVisible, setIsVisible] = useState(true); // Видимість

    const addImage = () => setIsVisible(true);
    const increaseImage = () => setWidth(width + 50);
    const decreaseImage = () => setWidth(width > 50 ? width - 50 : width);
    const removeImage = () => setIsVisible(false);

    return (
        <div style={{ textAlign: 'center', margin: '20px' }}>
            {isVisible && (
                <a href="https://city-adm.lviv.ua/" target="_blank" rel="noreferrer">
                    <img 
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/%D0%92%D0%B8%D0%B4_%D0%BD%D0%B0_%D0%97%D0%B0%D0%BC%D0%BA%D0%BE%D0%B2%D1%83_%D0%93%D0%BE%D1%80%D1%83%2C_%D0%9B%D1%8C%D0%B2%D1%96%D0%B2.jpg/800px-%D0%92%D0%B8%D0%B4_%D0%BD%D0%B0_%D0%97%D0%B0%D0%BC%D0%BA%D0%BE%D0%B2%D1%83_%D0%93%D0%BE%D1%80%D1%83%2C_%D0%9B%D1%8C%D0%B2%D1%96%D0%B2.jpg" 
                        alt="Львів" 
                        style={{ width: `${width}px`, transition: '0.3s' }}
                    />
                </a>
            )}
            <div style={{ marginTop: '10px' }}>
                <button onClick={addImage}>Додати</button>
                <button onClick={increaseImage}>Збільшити</button>
                <button onClick={decreaseImage}>Зменшити</button>
                <button onClick={removeImage}>Видалити</button>
            </div>
        </div>
    );
}

export default Image;