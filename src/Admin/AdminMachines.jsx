"use client"

import { useState, useEffect } from "react"
import { Form, Button, Alert, Modal, Table, Badge } from "react-bootstrap"
import axios from "axios"

const AdminMachines = () => {
  const [formData, setFormData] = useState({
    name: "",
    format: "",
    price: "30",
    description: "",
    isActive: true
  })

  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [machines, setMachines] = useState([])
  const [editMachineId, setEditMachineId] = useState(null)
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false)
  const [machineToDelete, setMachineToDelete] = useState(null)

  useEffect(() => {
    fetchMachines()
  }, [])

  const fetchMachines = async () => {
    try {
      const response = await axios.get("https://madhusewingmachines.com/api/machines")
      if (response.data.success) {
        setMachines(response.data.machines)
      }
    } catch (error) {
      console.error("Error fetching machines:", error)
      setError("Failed to fetch machines.")
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    })
  }

  const resetForm = () => {
    setFormData({
      name: "",
      format: "",
      price: "30",
      description: "",
      isActive: true
    })
    setEditMachineId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      if (editMachineId) {
        await axios.put(`https://madhusewingmachines.com/api/machines/${editMachineId}`, formData)
        setMessage("Machine updated successfully!")
      } else {
        await axios.post("https://madhusewingmachines.com/api/machines", formData)
        setMessage("Machine added successfully!")
      }
      fetchMachines()
      resetForm()
      setShowModal(false)
    } catch (error) {
      console.error("Error details:", error.response?.data || error.message)
      setError(error.response?.data?.message || "Failed to save machine. Please check the data and try again.")
    }
  }

  const handleEdit = (machine) => {
    setFormData({
      name: machine.name,
      format: machine.format,
      price: machine.price.toString(),
      description: machine.description || "",
      isActive: machine.isActive
    })
    setEditMachineId(machine._id)
    setShowModal(true)
  }

  const handleDeleteClick = (machineId) => {
    setMachineToDelete(machineId)
    setShowDeleteConfirmation(true)
  }

  const handleDeleteConfirm = async () => {
    try {
      await axios.delete(`https://madhusewingmachines.com/api/machines/${machineToDelete}`)
      setMessage("Machine deleted successfully!")
      fetchMachines()
    } catch (error) {
      setError("Failed to delete machine.")
      console.error(error)
    } finally {
      setShowDeleteConfirmation(false)
      setMachineToDelete(null)
    }
  }

  return (
    <div className="container">
      <h1 className="text-center">Admin Panel - Machines</h1>
      {message && (
        <Alert variant="success" className="text-center" onClose={() => setMessage("")} dismissible>
          {message}
        </Alert>
      )}
      {error && (
        <Alert variant="danger" className="text-center" onClose={() => setError("")} dismissible>
          {error}
        </Alert>
      )}

      <div className="mb-3">
        <Button variant="primary" onClick={() => setShowModal(true)}>
          Add Machine
        </Button>
      </div>

      {/* Add/Edit Machine Modal */}
      <Modal
        show={showModal}
        onHide={() => {
          setShowModal(false)
          resetForm()
        }}
        size="md"
      >
        <Modal.Header closeButton>
          <Modal.Title>{editMachineId ? "Edit Machine" : "Add Machine"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Machine Name</Form.Label>
              <Form.Control 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
                placeholder="e.g., DST-BERNINA-14x8"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Format</Form.Label>
              <Form.Control 
                type="text" 
                name="format" 
                value={formData.format} 
                onChange={handleChange} 
                required 
                placeholder="e.g., DST, JEF, PES"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Price (₹)</Form.Label>
              <Form.Control 
                type="number" 
                name="price" 
                value={formData.price} 
                onChange={handleChange} 
                required 
                min="0"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description (Optional)</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Additional details about this machine"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                name="isActive"
                label="Is Active (Show to customers)"
                checked={formData.isActive}
                onChange={handleChange}
              />
            </Form.Group>

            <Button variant="primary" type="submit" className="mt-3">
              {editMachineId ? "Update Machine" : "Add Machine"}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteConfirmation} onHide={() => setShowDeleteConfirmation(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this machine?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteConfirmation(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteConfirm}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Machines Table */}
      <h3 className="mt-5">Machines List</h3>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Machine Name</th>
            <th>Format</th>
            <th>Price</th>
            <th>Status</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {machines.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center">No machines found</td>
            </tr>
          ) : (
            machines.map((machine) => (
              <tr key={machine._id}>
                <td>{machine.name}</td>
                <td><Badge bg="info">{machine.format}</Badge></td>
                <td>₹{machine.price}</td>
                <td>
                  <Badge bg={machine.isActive ? "success" : "secondary"}>
                    {machine.isActive ? "Active" : "Inactive"}
                  </Badge>
                </td>
                <td>{machine.description || '-'}</td>
                <td>
                  <Button variant="warning" size="sm" onClick={() => handleEdit(machine)} className="me-2">
                    Edit
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleDeleteClick(machine._id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  )
}

export default AdminMachines
