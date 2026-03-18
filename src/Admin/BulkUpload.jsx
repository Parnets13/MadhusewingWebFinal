import React, { useState } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";

const BulkUpload = () => {
    const [file, setFile] = useState(null);

    const handleFileUpload = (e) => {
        setFile(e.target.files[0]);
    };

    const handleUpload = () => {
        if (!file) {
            alert("Please select a file first!");
            return;
        }
        alert(`Uploading ${file.name}`);
    };

    return (
        <Container className="py-4">
            <h2 className="text-center fw-bold mb-4">📤 Bulk Product Upload</h2>

            <Form className="d-flex gap-3 justify-content-center">
                <Form.Group controlId="formFile">
                    <Form.Control type="file" accept=".csv" onChange={handleFileUpload} />
                </Form.Group>
                <Button variant="primary" onClick={handleUpload}>
                    Upload
                </Button>
            </Form>

            {file && (
                <Alert variant="success" className="mt-3 text-center">
                    Selected File: <strong>{file.name}</strong>
                </Alert>
            )}
        </Container>
    );
};

export default BulkUpload;
