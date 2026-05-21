import React, { useState } from 'react';

function ProductCard({ product, addReview }) {
    const [newReview, setNewReview] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newReview.trim()) {
            addReview(product.id, newReview);
            setNewReview("");
        }
    };

    return (
        <div style={styles.card}>
            <h3 style={styles.name}>{product.name}</h3>
            <ul>
                {product.reviews.map((review, index) => (
                    <li key={index}>{review}</li>
                ))}
            </ul>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Add a review..."
                    value={newReview}
                    onChange={(e) => setNewReview(e.target.value)}
                    style={styles.input}
                />
                <button type="submit" style={styles.button}>Add</button>
            </form>
        </div>
    );
}

const styles = {
    card: {
        border: '1px solid #ccc',
        padding: '10px',
        marginBottom: '15px',
        width: '60%',
        margin: '0 auto'
    },
    name: {
        color: '#2c3e50'
    },
    input: {
        padding: '6px',
        width: '70%',
        marginRight: '8px',
        borderRadius: '4px',
        border: '1px solid black'
    },
    button: {
        padding: '6px 12px',
        borderRadius: '2px',
        color: 'black',
        cursor: 'pointer'
    }
};

export default ProductCard;
