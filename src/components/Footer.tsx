import { Container, Row, Col } from 'react-bootstrap';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6} className="text-center text-md-start mb-3 mb-md-0">
            <p className={styles.footerText}>
              © {new Date().getFullYear()} ViaJus. Todos os direitos reservados.
            </p>
          </Col>
          <Col xs={12} md={6} className="d-flex justify-content-center justify-content-md-end align-items-center gap-4">
            <div className={styles.logoPlaceholder}>Logo Institucional 1</div>
            <div className={styles.logoPlaceholder}>Logo Institucional 2</div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
