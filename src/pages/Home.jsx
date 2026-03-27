import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
function Home() {
  return (
    <div>
      <div className="bg-danger text-white text-center p-5">
        <h1>Employee Management System</h1>
        <p>Manage your employees easily and efficiently</p>
        <Button variant="light">Get Started</Button>
      </div>

      <Container className="mt-5">
        <Row>
          <Col md={4}>
            <Card className="shadow text-center p-3">
              <Card.Body>
                <h4>Add Employee</h4>
                <p>Create new employee records </p>
                <Button variant="primary">Add</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow text-center p-3">
              <Card.Body>
                <h4>View Employees</h4>
                <p>See all employee details in one place</p>
                <Button variant="success">View</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow text-center p-3">
              <Card.Body>
                <h4>Manage Records</h4>
                <p>Edit or delete employee information</p>
                <Button variant="warning">Manage</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Home;
