import React, { useState } from "react";
import { Container, Table, Button, Form } from "react-bootstrap";

const RoleBasedAccessControl = () => {
    const [users, setUsers] = useState([
        { id: 1, name: "Admin1", role: "Super Admin" },
        { id: 2, name: "Admin2", role: "Product Manager" },
        { id: 3, name: "Admin3", role: "Order Manager" },
    ]);

    const handleRoleChange = (id, newRole) => {
        setUsers(users.map(user => user.id === id ? { ...user, role: newRole } : user));
    };

    return (
        <Container className="py-4">
            <h2 className="text-center mb-4">Role Management</h2>

            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>Admin Name</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id} className="text-center">
                            <td>{user.name}</td>
                            <td>
                                <Form.Select
                                    value={user.role}
                                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                                >
                                    <option value="Super Admin">Super Admin</option>
                                    <option value="Product Manager">Product Manager</option>
                                    <option value="Order Manager">Order Manager</option>
                                </Form.Select>
                            </td>
                            <td>
                                <Button variant="danger">Remove</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    );
};

export default RoleBasedAccessControl;
