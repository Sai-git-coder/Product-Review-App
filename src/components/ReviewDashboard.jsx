import React, { Component } from 'react';
import ProductCard from './ProductCard';

class ReviewDashboard extends Component {
    constructor(props) {
        super(props);
        this.state = {
            products: [
                { id: 1, name: "Wireless Headphones", reviews: ["Great sound!", "Very comfortable."] },
                { id: 2, name: "Smart Watch", reviews: ["Looks nice!", "Good battery life."] },
                { id: 3, name: "Bluetooth Speaker", reviews: ["Nice.", "Easy to carry."] }
            ]
        };
    }

    handleAddReview = (productId, newReview) => {
        this.setState(prevState => ({
            products: prevState.products.map(product =>
                product.id === productId
                    ? { ...product, reviews: [...product.reviews, newReview] }
                    : product
            )
        }));
    };

    render() {
        return (
            <div style={styles.container}>
                <h1 style={styles.title}>Product Review Dashboard</h1>
                {this.state.products.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        addReview={this.handleAddReview}
                    />
                ))}
            </div>
        );
    }
}

const styles = {
    container: {
        padding: '20px',
    },
    title: {
        textAlign: 'center',
        marginBottom: '20px',
        color: 'black'
    }
};

export default ReviewDashboard;
