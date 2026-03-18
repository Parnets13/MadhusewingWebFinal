import React, { useState } from 'react';
import { Table, Button, Form, InputGroup } from 'react-bootstrap';

const TopDiscounted = () => {
    const [products, setProducts] = useState([
        { id: 1, name: 'Singer Heavy Duty 4452', originalPrice: 300, discountedPrice: 220, discount: 27, visible: true },
        { id: 2, name: 'Brother CS6000i', originalPrice: 250, discountedPrice: 180, discount: 28, visible: true },
    ]);

    const [newProduct, setNewProduct] = useState({ name: '', originalPrice: '', discountedPrice: '', discount: '', visible: true });

    const handleAddProduct = () => {
        if (!newProduct.name || !newProduct.originalPrice || !newProduct.discountedPrice) return;

        const discountPercentage = ((newProduct.originalPrice - newProduct.discountedPrice) / newProduct.originalPrice) * 100;

        setProducts([...products, { ...newProduct, id: Date.now(), discount: Math.round(discountPercentage) }]);
        setNewProduct({ name: '', originalPrice: '', discountedPrice: '', discount: '', visible: true });
    };

    const handleDelete = (id) => {
        setProducts(products.filter(product => product.id !== id));
    };

    const toggleVisibility = (id) => {
        setProducts(products.map(product => product.id === id ? { ...product, visible: !product.visible } : product));
    };

    return (
        <div className="p-4">
            <h2 className="mb-4">Admin - Top Discounted Sewing Machines</h2>

            {/* Add New Discounted Product */}
            <div className="mb-4">
                <InputGroup className="mb-2">
                    <Form.Control
                        type="text"
                        placeholder="Sewing Machine Name"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    />
                    <Form.Control
                        type="number"
                        placeholder="Original Price"
                        value={newProduct.originalPrice}
                        onChange={(e) => setNewProduct({ ...newProduct, originalPrice: Number(e.target.value) })}
                    />
                    <Form.Control
                        type="number"
                        placeholder="Discounted Price"
                        value={newProduct.discountedPrice}
                        onChange={(e) => setNewProduct({ ...newProduct, discountedPrice: Number(e.target.value) })}
                    />
                    <Button onClick={handleAddProduct} variant="primary">
                        Add Sewing Machine
                    </Button>
                </InputGroup>
            </div>

            {/* Products Table */}
            <Table bordered responsive>
                <thead className="bg-light">
                    <tr>
                        <th>Sewing Machine</th>
                        <th>Original Price</th>
                        <th>Discounted Price</th>
                        <th>Discount %</th>
                        <th>Visible</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => (
                        <tr key={product.id} className="text-center">
                            <td>{product.name}</td>
                            <td>${product.originalPrice}</td>
                            <td>${product.discountedPrice}</td>
                            <td className="text-danger fw-bold">{product.discount}</td>
                            <td>
                                <Button
                                    onClick={() => toggleVisibility(product.id)}
                                    variant={product.visible ? 'success' : 'secondary'}
                                >
                                    {product.visible ? 'Visible' : 'Hidden'}
                                </Button>
                            </td>
                            <td>
                                <Button onClick={() => handleDelete(product.id)} variant="danger">
                                    Delete
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
};

export default TopDiscounted;
