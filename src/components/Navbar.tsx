"use client";

import { Navbar, Container } from 'react-bootstrap';
import styles from './Navbar.module.css'; // Import CSS Module

export default function AppNavbar() {
  return (
    // Use the custom CSS class from the module
    <Navbar className={styles.navbar} expand="lg">
      <Container>
        <Navbar.Brand href="/" className="d-flex align-items-center">
          {/* Placeholder for a logo */}
          <div className={styles.logoPlaceholder}>
            VJ
          </div>
          ViaJus
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
}