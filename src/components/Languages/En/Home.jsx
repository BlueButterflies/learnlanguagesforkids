
import { Card, Button, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Data from '../../Data/dataHomeLanguage.json';

const Home = () => {
    return (
        <div className="container text-center">

            <h1 className="mb-4">Learn English</h1>

            <Row xs={1} sm={2} md={3}
                className="g-4 justify-content-center">

                {Data.map(data => (
                    <Col key={data.id}>
                        <Card className="h-100 shadow-sm">
                            <Card.Body>

                                <div style={{ fontSize: '64px' }}>
                                    {data.icon}
                                </div>

                                <Card.Title>
                                    {data.title}
                                </Card.Title>

                                <Button
                                    as={Link}
                                    to={data.path}
                                    variant="primary"
                                >
                                    Start learning
                                </Button>

                            </Card.Body>
                        </Card>
                    </Col>
                ))}

            </Row>
        </div>
    );
};

export default Home;
