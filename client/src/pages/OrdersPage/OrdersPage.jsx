import "./style.css";
import { storage, API_BASE_URL } from "../../config";
import React, { useState, useEffect } from "react";
import { Table, Col, Row, Form, Button, FloatingLabel } from 'react-bootstrap';
import Splitter from "../../components/Splitter/Splitter";
import { format } from 'date-fns';
import OrderModal from "./components/OrderModal/OrderModal";

function OrdersPage() {

    const [isNew, setNew] = useState(false);

    const [orders, setOrders] = useState(null);

    const [showNew, setShowNew] = useState(true);
    const [showActive, setShowActive] = useState(true);
    const [showCanceled, setShowCanceled] = useState(false);
    const [showRefused, setShowRefused] = useState(false);

    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        const url = API_BASE_URL + "request/account/" + storage.getItem("id");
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

    const onAdd = () => {
        setNew(true);
    }

    const onCloseModal = () => {
        setNew(false);

        fetchOrders();
    };

    const onCancel = async (id) => {

        const url = API_BASE_URL + "request";

        try {
            await fetch(url, {
                method: "PUT",
                headers: {
                    'Authorization': `Bearer ${storage.getItem('token')}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: id,
                    state: "CANCELED"
                }),
            });

            onCloseModal();
        } catch (error) {
            console.error(error);
        }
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

        const date = format(new Date(order.date), 'dd.MM.yyyy');
        const state = order.state === "NEW" ? "Новая" :
            order.state === "ACTIVE" ? "Принята" :
                order.state === "CANCELED" ? "Отменена" :
                    "Отклонена";

        const value = (
            <tr key={order._id}>
                <td>{index + 1}</td>
                <td>{order.credit.name}</td>
                <td>{order.sum} BYN</td>
                <td>{order.description}</td>
                <td>{order.credit.percent}%</td>
                <td>{order.credit.duration}</td>
                <td>{date}</td>
                <td>{state}</td>
                <td>{order.state === "NEW" && (<Button className='btn-danger' onClick={() => { onCancel(order._id) }}>Отменить</Button>)}</td>
            </tr>
        );

        if (search.length === 0 ||
            (index + 1).toString().includes(search) ||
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
                            <p className='fs-3 fw-bold'>Мои заявки:</p>
                        </Col>
                        <Col className="col-auto align-self-center">
                            <Button className='btn-main' onClick={onAdd}>Добавить</Button>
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

            {(isNew) && (<OrderModal onCloseModal={onCloseModal} />)}
        </div>
    );
}

export default OrdersPage;