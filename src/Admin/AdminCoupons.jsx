import React, { useState } from "react";
import { Table, Container, Button, Card } from "react-bootstrap";

const AdminCoupons = () => {
    const [coupons, setCoupons] = useState([
        { id: 1, code: "SAVE10", discount: "10%", expiry: "2025-12-31", status: "Active" },
        { id: 2, code: "FESTIVE20", discount: "20%", expiry: "2025-06-30", status: "Active" },
        { id: 3, code: "WELCOME5", discount: "5%", expiry: "2024-12-01", status: "Expired" },
    ]);

    const addCoupon = () => {
        alert("Coupon added successfully!");
        const newCoupon = {
            id: coupons.length + 1,
            code: "NEWCODE" + (coupons.length + 1),
            discount: "15%",
            expiry: "2025-08-31",
            status: "Active"
        };
        setCoupons([...coupons, newCoupon]);
    };

    const editCoupon = (id) => {
        const newDiscount = prompt("Enter new discount percentage:");
        const newExpiry = prompt("Enter new expiry date (YYYY-MM-DD):");
        if (newDiscount && newExpiry) {
            setCoupons(coupons.map(coupon =>
                coupon.id === id ? { ...coupon, discount: newDiscount, expiry: newExpiry } : coupon
            ));
        }
    };

    const deleteCoupon = (id) => {
        setCoupons(coupons.filter(coupon => coupon.id !== id));
        alert("Coupon deleted successfully!");
    };

    return (
        <Container className="py-4 d-flex flex-column align-items-center">
            <h2 className="text-center fw-bold mb-4">🎟️ Coupon Management</h2>

            <Card className="w-100 shadow-lg" style={{ maxWidth: "800px" }}>
                <Card.Body>
                    <Card.Title className="fw-bold text-dark">Coupons List</Card.Title>

                    {/* Coupons Table */}
                    <Table bordered hover responsive className="mt-3">
                        <thead className="table-light">
                            <tr>
                                <th>Code</th>
                                <th>Discount</th>
                                <th>Expiry</th>
                                <th>Status</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {coupons.map((coupon) => (
                                <tr key={coupon.id} className={coupon.status === "Expired" ? "table-danger" : "table-success"}>
                                    <td>{coupon.code}</td>
                                    <td>{coupon.discount}</td>
                                    <td>{coupon.expiry}</td>
                                    <td className={`fw-bold ${coupon.status === "Expired" ? "text-danger" : "text-success"}`}>
                                        {coupon.status}
                                    </td>
                                    <td className="text-center">
                                        <Button variant="warning" className="me-2" onClick={() => editCoupon(coupon.id)}>
                                            Edit
                                        </Button>
                                        <Button variant="danger" onClick={() => deleteCoupon(coupon.id)}>
                                            Delete
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>

                    {/* Add Coupon Button */}
                    <Button variant="primary" className="d-flex align-items-center gap-2 mt-3" onClick={addCoupon}>
                        ➕ Add Coupon
                    </Button>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default AdminCoupons;
