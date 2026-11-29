import React from "react";
import { Card, Button, CardGroup, CardBody, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom'
import Data from '../../Data/dataHomeLanguage.json'; // Importing data.json if needed

const Home = () => {

    return (

        <Row xs={1} md={2} className="g-4 text-center justify-content-center" >

            <Card className="text-center" >
                <CardGroup>
                    <CardBody>
                        
                        {Data.map(data => (
                            <Card key={data.id} className="text-center home" style={{ width: '15rem' }}>


                        </Card>))}
                    </CardBody>
                </CardGroup>
            </Card>
        </Row >
    )
}
export default Home;