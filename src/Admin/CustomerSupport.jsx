import React, { useState } from "react";
import { Container, Table, Button } from "react-bootstrap";

const CustomerSupport = () => {
    const [tickets, setTickets] = useState([
        { id: 1, user: "John Doe", issue: "Order not delivered", status: "Pending" },
        { id: 2, user: "Jane Smith", issue: "Received a damaged product", status: "Resolved" },
    ]);

    const updateStatus = (id, status) => {
        setTickets(tickets.map(ticket => ticket.id === id ? { ...ticket, status } : ticket));
    };

    return (
        <Container className="py-4">
            <h2 className="text-center fw-bold mb-4">📞 Customer Support Tickets</h2>

            <Table striped bordered hover responsive>
                <thead className="bg-light">
                    <tr className="text-center">
                        <th>User</th>
                        <th>Issue</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {tickets.map(ticket => (
                        <tr key={ticket.id} className="text-center">
                            <td>{ticket.user}</td>
                            <td>{ticket.issue}</td>
                            <td>
                                <span className={`badge ${ticket.status === "Resolved" ? "bg-success" : "bg-warning text-dark"}`}>
                                    {ticket.status}
                                </span>
                            </td>
                            <td>
                                {ticket.status !== "Resolved" && (
                                    <Button
                                        variant="success"
                                        size="sm"
                                        onClick={() => updateStatus(ticket.id, "Resolved")}
                                    >
                                        Mark Resolved
                                    </Button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    );
};

export default CustomerSupport;
