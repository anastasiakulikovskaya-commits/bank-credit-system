import "./style.css";
import React, { useState, useEffect } from "react";
import { format } from 'date-fns';
import { API_BASE_URL, storage } from '../../../../config';
import { Table, Col, Row, Form, Button, FloatingLabel } from "react-bootstrap";
import Splitter from "../../../../components/Splitter/Splitter";

function OrdersView() {
    const [showNew, setShowNew] = useState(true);
    const [showActive, setShowActive] = useState(true);
    const [showCanceled, setShowCanceled] = useState(false);
    const [showRefused, setShowRefused] = useState(false);

    const [search, setSearch] = useState("");

    const [orders, setOrders] = useState(null);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        const url = API_BASE_URL + "request";
        try {
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    'Authorization': `Bearer ${storage.getItem('token')}`,
                    "Content-Type": "application/json",
                }
            });
            const responseData = await response.json();
            setOrders(responseData);
        } catch (error) {
            console.error(error);
        }
    }

    const onUpdate = async (id, state) => {
        const url = API_BASE_URL + "request";
        try {
            const response = await fetch(url, {
                method: "PUT",
                headers: {
                    'Authorization': `Bearer ${storage.getItem('token')}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: id,
                    state: state
                }),
            });
            const responseData = await response.json();

            if (!responseData.keyword) {
                await fetchOrders();
            }
            else {
                alert("Что-то пошло не так");
                console.error(responseData.message)
            }
        } catch (error) {
            console.error(error);
        }
    }

    const getCredentials = (firstname, surname, lastname) => {
        if (!firstname && !surname && !lastname)
            return "Не указан";

        return (!surname ? "" : surname + " ") + (!firstname ? "" : firstname[0] + ".") + (!lastname ? "" : lastname[0] + ".");
    }

    const filterBySearch = (order, index) => {
        if (order.state === "NEW" && !showNew)
            return <></>;

        if (order.state === "ACTIVE" && !showActive)
            return <></>;

        if (order.state === "CANCELED" && !showCanceled)
            return <></>;

        if (order.state === "REFUSED" && !showRefused)
            return <></>;

        const credentials = getCredentials(order.profileInfo.firstname, order.profileInfo.surname, order.profileInfo.lastname);
        const work = order.profileInfo.company + " (" + order.profileInfo.position + ", " + order.profileInfo.salary + " BYN)";
        const date = format(new Date(order.date), 'dd.MM.yyyy');
        const state = order.state === "NEW" ? "Новая" :
            order.state === "ACTIVE" ? "Принята" :
                order.state === "CANCELED" ? "Отменена" :
                    "Отклонена";

        const value = (
            <tr key={order._id}>
                <td>{index + 1}</td>
                <td>{credentials}</td>
                <td>{work}</td>
                <td>{order.credit.name}</td>
                <td>{order.sum} BYN</td>
                <td>{order.description}</td>
                <td>{order.credit.percent}%</td>
                <td>{order.credit.duration}</td>
                <td>{date}</td>
                <td>{state}</td>
                <td>{order.state === "NEW" && (<Button className='btn-danger' onClick={() => { onUpdate(order._id, "REFUSED") }}>Отклонить</Button>)}</td>
                <td>{order.state === "NEW" && (<Button className='btn-success' onClick={() => { onUpdate(order._id, "ACTIVE") }}>Принять</Button>)}</td>
            </tr>
        );

        if (search.length === 0 ||
            (index + 1).toString().includes(search) ||
            credentials.includes(search) ||
            work.includes(search) ||
            order.credit.name.includes(search) ||
            String(order.sum).includes(search) ||
            order.description.includes(search) ||
            String(order.credit.percent).includes(search) ||
            order.credit.duration.includes(search) ||
            date.includes(search))
            return value;

        return (<></>);
    }

    return (
        <div className="mt-3">
            <Row className="justify-content-between ms-1 me-1">
                <Col className="col-auto">
                    <Row>
                        <Col className="col-auto">
                            <p className='fs-3 fw-bold'>Заявки:</p>
                        </Col>
                    </Row>
                </Col>
                <Col className="col-auto">
                    <Row className="justify-content-start">
                        <Col className="col-4">
                            <Form.Check type="checkbox" checked={showNew} onChange={() => { setShowNew(!showNew) }} label="Новые" />
                            <Form.Check type="checkbox" checked={showActive} onChange={() => { setShowActive(!showActive) }} label="Принятые" />
                        </Col>
                        <Col className="col-4">
                            <Form.Check type="checkbox" checked={showCanceled} onChange={() => { setShowCanceled(!showCanceled) }} label="Отмененные" />
                            <Form.Check type="checkbox" checked={showRefused} onChange={() => { setShowRefused(!showRefused) }} label="Отклоненные" />
                        </Col>
                        <Col className="col-4">
                            <FloatingLabel controlId="floatingSearch" label="Поиск">
                                <Form.Control type="text" placeholder="search" value={search} onChange={(e) => setSearch(e.target.value)} />
                            </FloatingLabel>
                        </Col>
                    </Row>
                </Col>
            </Row>
            <Splitter />
            <Row className="ms-1 me-1">
                {!!orders && orders.length !== 0 ? (
                    <Table striped bordered hover className="mt-3">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Клиент</th>
                                <th>Работа</th>
                                <th>Кредит</th>
                                <th>Сумма</th>
                                <th>Комментарий</th>
                                <th>Процент</th>
                                <th>Длительность</th>
                                <th>Дата</th>
                                <th>Статус</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order, index) => filterBySearch(order, index))}
                        </tbody>
                    </Table>) :
                    (
                        <Row className="justify-content-center">
                            <Col className="col-auto">
                                <p className='fs-3 mt-3'>Список пуст</p>
                            </Col>
                        </Row>
                    )}
            </Row>
        </div>
    );
}

export default OrdersView;