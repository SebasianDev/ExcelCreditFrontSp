import { Navbar, Container } from 'react-bootstrap';

const Header = () => {
  return (
    <Navbar bg="primary" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="#" className="fw-bold">
          📋 Task Manager
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
};

export default Header;

