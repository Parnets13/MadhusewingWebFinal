import React, { useState, useEffect } from "react";
import {
  Container,
  Navbar,
  Form,
  InputGroup,
  Nav,
  Button,
  Badge,
  Dropdown,
} from "react-bootstrap";
import { Heart, Person, Cart, Search, List, Box } from "react-bootstrap-icons";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import logo from "../Assets/logo.png";
import { motion } from "framer-motion";
import axios from "axios";

const Header = () => {
  const { user, logout } = useAuth();
  const { cart = [] } = useCart();
  const { wishlist = [] } = useWishlist();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const primaryColor = "#25A1D5";
  const iconStyle = { color: primaryColor };

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const response = await axios.get("https://madhusewingmachines.com/api/products");
        setAllProducts(response.data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchAllProducts();
  }, []);

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    const filtered = allProducts.filter((product) => {
      const productName = product.name.toLowerCase();
      const productBrand = product.brand.toLowerCase();
      const productType = product.type.toLowerCase();
      return (
        productName.includes(query) ||
        productBrand.includes(query) ||
        productType.includes(query)
      );
    });

    setSearchResults(filtered);
    setShowResults(query.length > 0);
  };

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      setShowResults(true);
    }
  };

  const handleResultClick = (productId) => {
    navigate(`/product/${productId}`);
    setShowResults(false);
    setExpanded(false); // Close the hamburger menu
  };

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <>
      {/* Main Navbar */}
      <Navbar bg="white" expand="lg" fixed="top" className="shadow-sm py-2" style={{ zIndex: 1000 }}>
        <Container fluid className="align-items-center">
          {/* Logo */}
          <Navbar.Brand as={Link} to="/">
            <motion.img src={logo} alt="Logo" height="60" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} />
          </Navbar.Brand>

          {/* Hamburger Menu */}
          <Navbar.Toggle aria-controls="main-nav" onClick={() => setExpanded(!expanded)}>
            <List size={30} />
          </Navbar.Toggle>

          {/* Navbar Content */}
          <Navbar.Collapse id="main-nav" className="justify-content-end" in={expanded}>
            {/* Search Bar for Large Screens */}
            <Form className="d-none d-lg-flex me-3" style={{ width: "650px" }}> {/* Reduced width */}
              <InputGroup style={{ border: `2px solid ${primaryColor}`, borderRadius: "30px", overflow: "hidden" }}>
                <Form.Control
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={handleSearch}
                />
                <Button variant="light" onClick={handleSearchSubmit}>
                  <Search style={iconStyle} />
                </Button>
              </InputGroup>

              {/* Search Results Dropdown */}
              {showResults && searchResults.length > 0 && (
                <motion.div
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: "0",
                    right: "0",
                    backgroundColor: "white",
                    border: `1px solid ${primaryColor}`,
                    borderRadius: "5px",
                    zIndex: 1000,
                    marginTop: "5px",
                    maxHeight: "300px",
                    overflowY: "auto",
                    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                  }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {searchResults.map((product) => (
                    <motion.div
                      key={product._id}
                      style={{
                        padding: "10px",
                        cursor: "pointer",
                        borderBottom: `1px solid ${primaryColor}`,
                        display: "flex",
                        alignItems: "center",
                        gap: "15px",
                        transition: "background-color 0.2s ease",
                      }}
                      whileHover={{ backgroundColor: "#f8f9fa" }}
                      onClick={() => handleResultClick(product._id)}
                    >
                      <img
                        src={
                          product.images?.length > 0 && product.images[0]?.url
                            ? `https://madhusewingmachines.com/uploads/${product.images[0].url}`
                            : '/placeholder.jpg'
                        }

                        alt={product.name}
                        style={{
                          width: "50px",
                          height: "50px",
                          objectFit: "cover",
                          borderRadius: "5px",
                          border: `1px solid ${primaryColor}`,
                        }}
                      />
                      <div>
                        <div style={{ fontWeight: "500", color: "#333" }}>{product.name}</div>
                        <div style={{ fontSize: "14px", color: "#666" }}>{product.brand} - {product.type}</div>
                      </div>
                      <div style={{ color: primaryColor, fontWeight: "500" }}>₹{product.price}</div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </Form>

            {/* Navigation Items */}
            <Nav className="align-items-center">
              {/* About Us Link with Icon */}
              {/* <Nav.Link as={Link} to="/aboutUs" onClick={() => setExpanded(false)}>
                <Box style={iconStyle} /> About Us
              </Nav.Link> */}

              <Nav.Link as={Link} to="/wishlist" onClick={() => setExpanded(false)} className="position-relative">
                <Heart style={iconStyle} /> Wishlist
                {wishlist.length > 0 && (
                  <Badge bg="danger" className="position-absolute top-0 start-100 translate-middle">
                    {wishlist.length}
                  </Badge>
                )}
              </Nav.Link>
              <Nav.Link as={Link} to="/cart" onClick={() => setExpanded(false)} className="position-relative">
                <Cart style={iconStyle} /> My Cart
                {cart.length > 0 && (
                  <Badge bg="danger" className="position-absolute top-0 start-100 translate-middle">
                    {cart.length}
                  </Badge>
                )}
              </Nav.Link>

              {/* Show "My Orders" and "Account" only if user is logged in */}
              {user && (
                <Dropdown>
                  <Dropdown.Toggle variant="light" id="profile-dropdown" style={{ border: "none", background: "none", color: "#333" }}>
                    <Person style={iconStyle} /> Account
                  </Dropdown.Toggle>

                  <Dropdown.Menu align="end">
                    <Dropdown.Item as={Link} to="/profile" onClick={() => setExpanded(false)}>
                      My Profile
                    </Dropdown.Item>
                    <Dropdown.Item as={Link} to="/OrderHistory" onClick={() => setExpanded(false)}>
                      Order History
                    </Dropdown.Item>
                    <Dropdown.Item as={Link} to="/ServiceHistory" onClick={() => setExpanded(false)}>
                      Service History
                    </Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item
                      onClick={() => {
                        setExpanded(false);
                        logout();
                      }}
                    >
                      Logout
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              )}

              {/* Show "Login" if user is not logged in */}
              {!user && (
                <Nav.Link
                  onClick={() => {
                    setExpanded(false);
                    navigate("/login");
                  }}
                >
                  <Person style={iconStyle} /> Login
                </Nav.Link>
              )}
            </Nav>

            {/* Search Bar for Small Screens */}
            <div className="d-lg-none mt-3">
              <InputGroup style={{ border: `2px solid ${primaryColor}`, borderRadius: "30px", overflow: "hidden" }}>
                <Form.Control
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={handleSearch}
                />
                <Button variant="light" onClick={handleSearchSubmit}>
                  <Search style={iconStyle} />
                </Button>
              </InputGroup>

              {/* Search Results Dropdown */}
              {showResults && searchResults.length > 0 && (
                <motion.div
                  style={{
                    position: "absolute",
                    left: "10px",
                    right: "10px",
                    backgroundColor: "white",
                    border: `1px solid ${primaryColor}`,
                    borderRadius: "5px",
                    zIndex: 1000,
                    marginTop: "5px",
                    maxHeight: "300px",
                    overflowY: "auto",
                    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                  }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {searchResults.map((product) => (
                    <motion.div
                      key={product._id}
                      style={{
                        padding: "10px",
                        cursor: "pointer",
                        borderBottom: `1px solid ${primaryColor}`,
                        display: "flex",
                        alignItems: "center",
                        gap: "15px",
                        transition: "background-color 0.2s ease",
                      }}
                      whileHover={{ backgroundColor: "#f8f9fa" }}
                      onClick={() => handleResultClick(product._id)}
                    >
                      <img
                        src={
                          product.images?.length > 0 && product.images[0]?.url
                            ? `https://madhusewingmachines.com/uploads/${product.images[0].url}`
                            : '/placeholder.jpg'
                        }

                        alt={product.name}
                        style={{
                          width: "50px",
                          height: "50px",
                          objectFit: "cover",
                          borderRadius: "5px",
                          border: `1px solid ${primaryColor}`,
                        }}
                      />
                      <div>
                        <div style={{ fontWeight: "500", color: "#333" }}>{product.name}</div>
                        <div style={{ fontSize: "14px", color: "#666" }}>{product.brand} - {product.type}</div>
                      </div>
                      <div style={{ color: primaryColor, fontWeight: "500" }}>₹{product.price}</div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;