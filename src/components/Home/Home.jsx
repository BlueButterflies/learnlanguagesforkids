
import { Button, Card, CardBody, Row} from "react-bootstrap";
import { Link } from "react-router-dom";

import Data from "../Data/dataChoiceLanguage.json"; // Assuming you have a data.json file with the language data

const Home = () => {

    return (
                <Row xs={1} md={2} className="g-4 text-center justify-content-center">
                            {
                                Data.map(data => (

                                    <Card key={data.id}  className="text-center home d"style={{ width: '15rem' }}>
                                        <CardBody>
                                            <Card.Img className="image-home" variant="top" src={data.flag} />
                                            <div className="mb-2"></div>
                                            <Button variant="outline-primary" size="lg" as={Link} to={data.folder}>{data.language}</Button>
                                        </CardBody>
                                    </Card>
                                ))
                            }
                </Row>
    );
}

export default Home;