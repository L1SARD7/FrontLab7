import React from 'react';

function GoodsCard(props) {
    return (
        <div style={{ 
            border: '1px solid #ccc', 
            borderRadius: '10px', 
            padding: '15px', 
            textAlign: 'center',
            width: '200px',
            backgroundColor: '#fff'
        }}>
            <img 
                src={props.image} 
                alt={props.name} 
                style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '5px' }} 
            />
            <h3>{props.name}</h3>
            <p style={{ color: 'green', fontWeight: 'bold' }}>{props.price} грн</p>
        </div>
    );
}

export default GoodsCard;