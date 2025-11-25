import "./style.css";
import { Container, Table, Col, Row, FloatingLabel, Form, Button } from "react-bootstrap";
import React, { useState, useEffect } from 'react';
import { API_BASE_URL, storage } from '../../../../config';
import CreditModal from "./components/CreditModal/CreditModal";

function CreditsView() {
    const [search, setSearch] = useState("");
    const [credits, setCredits] = useState(null);
    const [isNew, setNew] = useState(false);

    const filterBySearch = (credit, index) => {
        const value = (
            <tr key={credit._id}>
                <td>{index + 1}</td>
                <td>{credit.name}</td>
                <td>{credit.type}</td>
                <td>{credit.description}</td>
                <td>{credit.minSum + " - " + credit.maxSum} BYN</td>
                <td>{credit.duration}</td>
                <td>{credit.percent}%</td>
                <td><Button className='btn-danger' onClick={() => {onDelete(credit._id)}}>Удалить</Button></td>
            </tr>
        );
        
        if (search.length === 0 ||
            (index+1).toString().includes(search) ||
            credit.name.includes(search) ||
            credit.type.includes(search) ||
            credit.description.includes(search) ||
            (credit.minSum + " - " + credit.maxSum).includes(search) ||
            credit.duration.includes(search) ||
            credit.percent.includes(search))
            return value;

        return (<></>);
    }

    const fetchCredits = async () => {
        const url = API_BASE_URL + "credit";
        try {
            const response = await fetch(url);
            const responseData = await response.json();
            setCredits(responseData);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        fetchCredits();
    }, []);

    const onAdd = () => {
        setNew(true);
    }

    const onDelete = async (id) => {
        const url = API_BASE_URL + "credit/" + id;
        try {
            const response = await fetch(url, {
                method: "DELETE",
                headers: {
                    'Authorization': `Bearer ${storage.getItem('token')}`,
                    "Content-Type": "application/json",
                }
            });

            const responseData = await response.json();

            if(!responseData.keyword){
                await fetchCredits();
            }
            else if(responseData.keyword === "ID"){
                alert("Произошла непредвиденная ошибка");
                console.error(responseData.message);
            }
        } catch (error) {
            console.error(error);
        }
    }

    const onCloseModal = () => {
        setNew(false);

        fetchCredits();
    };

    return (
        <Container>
            <Row className="justify-content-between mt-3">
                <Col className="col-auto">
                    <Row>
                        <Col className="col-auto">
                            <p className='fs-3'>Кредиты:</p>
                        </Col>
                        <Col className="col-auto align-self-center">
                            <Button className='btn-main' onClick={onAdd}>Добавить</Button>
                        </Col>
                    </Row>
                </Col>
                <Col className="col-2">
                    <FloatingLabel controlId="floatingSearch" label="Поиск">
                        <Form.Control type="text" placeholder="search" value={search} onChange={(e) => setSearch(e.target.value)} />
                    </FloatingLabel>
                </Col>
            </Row>
            {!!credits && credits.length !== 0 ? (
                <Table striped bordered hover className="mt-3">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Название</th>
                            <th>Тип</th>
                            <th>Описание</th>
                            <th>Сумма</th>
                            <th>Длительность</th>
                            <th>Процент</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {credits.map((credit, index) => filterBySearch(credit, index))}
                    </tbody>
                </Table>) :
                (
                    <Row className="justify-content-center">
                        <Col className="col-auto">
                            <p className='fs-3 mt-3'>Список пуст</p>
                        </Col>
                    </Row>
                )}

            {(isNew) && (<CreditModal onCloseModal={onCloseModal}/>)}
        </Container>
    );
}

export default CreditsView;