import React from "react";
import { Container, Row, Col, Card, Table, Badge, ListGroup } from "react-bootstrap";
import {
    FaUsers, FaBox, FaDollarSign, FaShoppingCart,
    FaClipboardList, FaBell, FaTasks, FaHistory
} from "react-icons/fa";

const AdminDashboard = () => {
    const stats = [
        { title: "Total Users", value: "1,234", icon: <FaUsers size={30} />, color: "primary" },
        { title: "Total Products", value: "567", icon: <FaBox size={30} />, color: "success" },
        { title: "Total Revenue", value: "$50,340", icon: <FaDollarSign size={30} />, color: "purple" },
        { title: "Orders Completed", value: "890", icon: <FaShoppingCart size={30} />, color: "warning" },
    ];

    const recentOrders = [
        { id: "#001", customer: "John Doe", amount: "$150", status: "Completed" },
        { id: "#002", customer: "Alice Smith", amount: "$250", status: "Pending" },
        { id: "#003", customer: "Bob Johnson", amount: "$175", status: "Shipped" },
    ];
    const pendingTasks = [
        { id: 1, task: "Approve new user registrations", icon: <FaClipboardList size={20} /> },
        { id: 2, task: "Update inventory stock levels", icon: <FaTasks size={20} /> },
        { id: 3, task: "Review new product listings", icon: <FaClipboardList size={20} /> },
    ];
    const notifications = [
        { id: 1, message: "Server maintenance scheduled for 2 PM", icon: <FaBell size={20} /> },
        { id: 2, message: "New order received from Alice Smith", icon: <FaBell size={20} /> },
        { id: 3, message: "Product stock running low on some items", icon: <FaBell size={20} /> },
    ];
    const activityLog = [
        { id: 1, activity: "Admin logged in", timestamp: "10:30 AM" },
        { id: 2, activity: "New product added", timestamp: "11:00 AM" },
        { id: 3, activity: "User 'Alice' updated profile", timestamp: "12:15 PM" },
    ];
    return (
        <Container fluid className="p-4 bg-light min-vh-100">
            {/* Header */}
            <div className="d-flex align-items-center bg-white p-3 shadow rounded mb-4">
                <img src="../assets/logo.png" alt="Logo" className="me-3" height={50} />
                <h1 className="fw-bold text-dark mb-0">Admin Dashboard</h1>
            </div>

            {/* Stats Cards */}
            <Row className="mb-4">
                {stats.map((stat, index) => (
                    <Col md={6} lg={3} key={index}>
                        <Card className={`text-white bg-${stat.color} shadow-sm`}>
                            <Card.Body className="d-flex justify-content-between align-items-center">
                                <div>
                                    <Card.Title>{stat.title}</Card.Title>
                                    <h3 className="fw-bold">{stat.value}</h3>
                                </div>
                                {stat.icon}
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Recent Orders & Notifications */}
            <Row>
                <Col md={6}>
                    <Card className="shadow-sm">
                        <Card.Header className="fw-bold">Recent Orders</Card.Header>
                        <Card.Body>
                            <Table striped bordered hover responsive>
                                <thead className="bg-light">
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Customer</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentOrders.map((order) => (
                                        <tr key={order.id}>
                                            <td>{order.id}</td>
                                            <td>{order.customer}</td>
                                            <td>{order.amount}</td>
                                            <td>
                                                <Badge bg={order.status === "Completed" ? "success" : "danger"}>
                                                    {order.status}
                                                </Badge>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={6}>
                    <Card className="shadow-sm">
                        <Card.Header className="fw-bold">System Notifications</Card.Header>
                        <ListGroup variant="flush">
                            {notifications.map((notification) => (
                                <ListGroup.Item key={notification.id} className="d-flex align-items-center">
                                    {notification.icon} <span className="ms-3">{notification.message}</span>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </Card>
                </Col>
            </Row>

            {/* Pending Tasks & Activity Log */}
            <Row className="mt-4">
                <Col md={6}>
                    <Card className="shadow-sm">
                        <Card.Header className="fw-bold">Pending Tasks</Card.Header>
                        <ListGroup variant="flush">
                            {pendingTasks.map((task) => (
                                <ListGroup.Item key={task.id} className="d-flex align-items-center">
                                    {task.icon} <span className="ms-3">{task.task}</span>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </Card>
                </Col>

                <Col md={6}>
                    <Card className="shadow-sm">
                        <Card.Header className="fw-bold">Recent Activity</Card.Header>
                        <ListGroup variant="flush">
                            {activityLog.map((log) => (
                                <ListGroup.Item key={log.id} className="d-flex align-items-center">
                                    <FaHistory size={20} className="text-muted me-2" />
                                    {log.activity} - <span className="text-muted ms-1">{log.timestamp}</span>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default AdminDashboard;   