import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import axios from "axios";

const ForgotPassword = () => {
    const [mobile, setMobile] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess(false);
        setLoading(true);

        try {
            // Replace with your backend API endpoint for sending OTP
            const response = await axios.post("https://madhusewingmachines.com/api/auth/send-otp", {
                mobile,
            });

            console.log("OTP Sent Successfully:", response.data);
            setSuccess(true);
            setMobile("");
        } catch (err) {
            console.error("Error Sending OTP:", err.response?.data?.message || "Something went wrong");
            setError(err.response?.data?.message || "Failed to send OTP");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: "#EFFBFF", minHeight: "100vh" }}>
            <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
                <Row className="w-100" style={{ maxWidth: "400px" }}>
                    <Col>
                        <h2 className="text-center mb-4">Forgot Password</h2>
                        <p className="text-muted text-center">
                            Enter your mobile number to receive an OTP.
                        </p>

                        {error && <Alert variant="danger">{error}</Alert>}
                        {success && <Alert variant="success">OTP sent successfully! Check your mobile.</Alert>}

                        <Form onSubmit={handleSubmit}>
                            {/* Mobile Number Input */}
                            <Form.Group controlId="formBasicMobile" className="mb-3">
                                <Form.Label>Mobile Number</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter your mobile number"
                                    value={mobile}
                                    onChange={(e) => setMobile(e.target.value)}
                                    required
                                />
                            </Form.Group>

                            {/* Submit Button */}
                            <Button
                                variant="primary"
                                type="submit"
                                className="w-100"
                                disabled={loading}
                                style={{ backgroundColor: "#64C3F9", borderColor: "#64C3F9" }}
                            >
                                {loading ? "Sending OTP..." : "Send OTP"}
                            </Button>
                        </Form>

                        {/* Back to Login Link */}
                        <p className="text-center mt-3">
                            Remember your password?{" "}
                            <a href="/login" className="text-primary text-decoration-none">
                                Login
                            </a>
                        </p>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default ForgotPassword;