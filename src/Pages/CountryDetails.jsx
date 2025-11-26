import React, { useEffect, useState } from 'react';
import { Col, Container, Row, Tabs, Tab, Table } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';

function CountryDetails() {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const countryname = queryParams.get("country");

    const [countryDetails, setCountryDetails] = useState(null);
    const [universities, setUniversities] = useState([]);

    useEffect(() => {

        fetch(`https://restcountries.com/v3.1/name/${countryname}`)
            .then((res) => res.json())
            .then((data) => {
                setCountryDetails(data[0]);
            })
            .catch((err) => console.error("Country fetch error:", err));
    }, [countryname]);

    useEffect(() => {
        if (!countryname) return;

        fetch(`http://universities.hipolabs.com/search?country=${countryname}`)
            .then((res) => res.json())
            .then((data) => setUniversities(data))
            .catch((err) => console.error("University fetch error:", err));
    }, [countryname]);

    return (
        <Container className="p-5 my-4">
            <div className="heading_container">
                <h2>Country Details & Universities</h2>
            </div>

            <Tabs defaultActiveKey="Country Details" id="country-tabs" className="mb-3">
                <Tab eventKey="Country Details" title="Country Details">
                    {countryDetails ? (
                        <Row>
                            <Col md="6">
                                <img
                                    src={countryDetails.flags.png}
                                    alt="flag"
                                    className="img-fluid"
                                />
                            </Col>
                            <Col md="6">
                                <div className="text-left p-2">
                                    <h4><b>Official Name :</b> {countryDetails.name.official}</h4>
                                    <h5><b>Common Name :</b> {countryDetails.name.common}</h5>
                                    <p><b>cca2</b> : {countryDetails.cca2}</p>
                                    <p><b>cioc</b> : {countryDetails.cioc}</p>
                                    <p><b>ccn3</b> : {countryDetails.ccn3}</p>
                                    <p><b>Capital</b> : {countryDetails.capital?.[0]}</p>
                                    <p><b>Independent</b> : {countryDetails.independent ? "Yes" : "No"}</p>
                                </div>
                            </Col>
                        </Row>
                    ) : (
                        <p>Loading country details...</p>
                    )}
                </Tab>

                <Tab eventKey="Universities" title="Universities">
                    <Table striped bordered hover variant="dark">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Name</th>
                                <th>Website</th>
                            </tr>
                        </thead>
                        <tbody>
                            {universities.length > 0 ? (
                                universities.map((value, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{value.name}</td>
                                        <td>
                                            <a
                                                className="btn btn-primary"
                                                target="_blank"
                                                rel="noreferrer"
                                                href={value.web_pages[0]}
                                            >
                                                Visit Website
                                            </a>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3">No universities found.</td>
                                </tr>
                            )}
                        </tbody>
                    </Table>
                </Tab>
            </Tabs>
        </Container>
    );
}

export default CountryDetails;
