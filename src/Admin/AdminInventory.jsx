import React, { useState } from "react";
import { Table, Container, Form, Button } from "react-bootstrap";
import { FaEdit, FaSearch, FaCheck, FaTimes } from "react-icons/fa";

const AdminInventory = () => {
    const [inventory, setInventory] = useState([
        { id: 1, product: "Singer 2025", category: "Sewing Machines", subcategory: "Basic", price: 2500, stock: 10, status: "Active", isEditing: false },
        { id: 2, product: "Brother Pro", category: "Sewing Machines", subcategory: "Advanced", price: 4600, stock: 5, status: "Active", isEditing: false },
        { id: 3, product: "Janome HD3000", category: "Sewing Machines", subcategory: "Heavy Duty", price: 1800, stock: 8, status: "Inactive", isEditing: false },
        { id: 4, product: "Juki TL-2000Qi", category: "Sewing Machines", subcategory: "Quilting", price: 2200, stock: 15, status: "Active", isEditing: false },
    ]);

    const [searchQuery, setSearchQuery] = useState("");

    // Function to handle input changes when editing
    const handleInputChange = (id, field, value) => {
        setInventory(inventory.map(item =>
            item.id === id ? { ...item, [field]: value } : item
        ));
    };

    // Function to toggle editing mode
    const toggleEdit = (id) => {
        setInventory(inventory.map(item =>
            item.id === id ? { ...item, isEditing: !item.isEditing } : item
        ));
    };

    // Function to toggle status
    const toggleStatus = (id) => {
        setInventory(inventory.map(item =>
            item.id === id
                ? { ...item, status: item.status === "Active" ? "Inactive" : "Active" }
                : item
        ));
    };

    // Filtering inventory based on search query
    const filteredInventory = inventory.filter(item =>
        item.product.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <Container className="py-4">
            <h2 className="fw-bold mb-3">📦 Stock Management</h2>

            {/* Search Bar */}
            <Form className="mb-3 d-flex">
                <Form.Control
                    type="text"
                    placeholder="Search products..."
                    className="me-2"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Button variant="success">
                    <FaSearch />
                </Button>
            </Form>

            {/* Inventory Table */}
            <div className="bg-white p-4 rounded shadow">
                <Table striped bordered hover responsive>
                    <thead className="bg-success text-white">
                        <tr>
                            <th>Product Name</th>
                            <th>Category</th>
                            <th>Subcategory</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredInventory.map(item => (
                            <tr key={item.id}>
                                <td>
                                    {item.isEditing ? (
                                        <Form.Control
                                            type="text"
                                            value={item.product}
                                            onChange={(e) => handleInputChange(item.id, "product", e.target.value)}
                                        />
                                    ) : (
                                        item.product
                                    )}
                                </td>
                                <td>
                                    {item.isEditing ? (
                                        <Form.Control
                                            type="text"
                                            value={item.category}
                                            onChange={(e) => handleInputChange(item.id, "category", e.target.value)}
                                        />
                                    ) : (
                                        item.category
                                    )}
                                </td>
                                <td>
                                    {item.isEditing ? (
                                        <Form.Control
                                            type="text"
                                            value={item.subcategory}
                                            onChange={(e) => handleInputChange(item.id, "subcategory", e.target.value)}
                                        />
                                    ) : (
                                        item.subcategory
                                    )}
                                </td>
                                <td>
                                    {item.isEditing ? (
                                        <Form.Control
                                            type="number"
                                            value={item.price}
                                            onChange={(e) => handleInputChange(item.id, "price", parseFloat(e.target.value) || 0)}
                                        />
                                    ) : (
                                        `₹${item.price}`
                                    )}
                                </td>
                                <td className="text-center">
                                    {item.isEditing ? (
                                        <Form.Control
                                            type="number"
                                            value={item.stock}
                                            onChange={(e) => handleInputChange(item.id, "stock", parseInt(e.target.value) || 0)}
                                        />
                                    ) : (
                                        item.stock
                                    )}
                                </td>
                                <td>
                                    <Button
                                        variant={item.status === "Active" ? "primary" : "danger"}
                                        size="sm"
                                        onClick={() => toggleStatus(item.id)}
                                    >
                                        {item.status}
                                    </Button>
                                </td>
                                <td>
                                    {item.isEditing ? (
                                        <Button variant="success" size="sm" onClick={() => toggleEdit(item.id)}>
                                            <FaCheck /> Save
                                        </Button>
                                    ) : (
                                        <Button variant="warning" size="sm" onClick={() => toggleEdit(item.id)}>
                                            <FaEdit /> Edit
                                        </Button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
        </Container>
    );
};

export default AdminInventory;
