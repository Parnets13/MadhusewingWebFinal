import React, { useState } from "react";
import { Table, Button, Container } from "react-bootstrap";

const ReviewManagement = () => {
    const [reviews, setReviews] = useState([
        { id: 1, user: "Alice", product: "Brother Sewing Machine", rating: 5, comment: "Excellent!", approved: true },
        { id: 2, user: "Bob", product: "Singer Sewing Machine", rating: 2, comment: "Not great", approved: false },
    ]);

    const toggleApproval = (id) => {
        setReviews(reviews.map(review => review.id === id ? { ...review, approved: !review.approved } : review));
    };

    return (
        <Container className="py-4">
            <h2 className="text-center mb-4">Review Management</h2>
            <Table striped bordered hover responsive>
                <thead className="bg-light">
                    <tr>
                        <th>User</th>
                        <th>Product</th>
                        <th>Rating</th>
                        <th>Comment</th>
                        <th>Approved</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {reviews.map(review => (
                        <tr key={review.id} className="text-center">
                            <td>{review.user}</td>
                            <td>{review.product}</td>
                            <td>{review.rating} ⭐</td>
                            <td>{review.comment}</td>
                            <td>{review.approved ? "Yes" : "No"}</td>
                            <td>
                                <Button
                                    variant={review.approved ? "warning" : "success"}
                                    onClick={() => toggleApproval(review.id)}
                                >
                                    {review.approved ? "Unapprove" : "Approve"}
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    );
};

export default ReviewManagement;
