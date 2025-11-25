import "./style.css";
import React, { useState, useEffect } from 'react';
import { Row, FloatingLabel, Form, Button, Modal } from 'react-bootstrap';
import { API_BASE_URL, storage } from "../../../../config";

function OrderModal({ onCloseModal }) {
    const [credits, setCredits] = useState([]);

    const [creditId, setCredit] = useState("");

    const [description, setDescription] = useState("");
    const [sum, setSum] = useState("");

    const [isCreditInvalid, setCreditInvalid] = useState(false);
    const [creditLabel, setCreditLabel] = useState("Кредит");

    const [isDescriptionInvalid, setDescriptionInvalid] = useState(false);
    const [descriptionLabel, setDescriptionLabel] = useState("Комментарий");

    const [isSumInvalid, setSumInvalid] = useState(false);
    const [sumLabel, setSumLabel] = useState("Сумма в BYN");

    useEffect(() => {
        fetchCredits();
    }, []);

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

    function isDouble(value) {
        return /^\d+(\.\d+)?$/.test(value);
    }

    const onSave = async () => {
        let isInvalid = !creditId || description.length === 0 || sum.length === 0;

        setCreditInvalid(isInvalid);
        setCreditLabel(isInvalid ? "Заполните поле!" : "Кредит");

        setDescriptionInvalid(isInvalid);
        setDescriptionLabel(isInvalid ? "Заполните поле!" : "Комментарий");

        setSumInvalid(isInvalid);
        setSumLabel(isInvalid ? "Заполните поле!" : "Сумма в BYN");

        if (isInvalid)
            return;

        isInvalid = !isDouble(sum);

        setSumInvalid(isInvalid);
        setSumLabel(isInvalid ? "Некорректный ввод!" : "Сумма в BYN");

        if (isInvalid)
            return;

        let credit = null;
        for(let i of credits)
            if(i._id === creditId)
                credit = i;

        isInvalid = sum < credit.minSum || sum > credit.maxSum;

        setSumInvalid(isInvalid);
        setSumLabel(isInvalid ? "Сумма не в диапазоне " + credit.minSum + " - " + credit.maxSum + " BYN" : "Сумма в BYN");

        if (isInvalid)
            return;

        const url = API_BASE_URL + "request";

        try {
            await fetch(url, {
                method: "POST",
                headers: {
                    'Authorization': `Bearer ${storage.getItem('token')}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    accountId: storage.getItem('id'),
                    creditId: creditId,
                    description: description,
                    sum: sum
                }),
            });


            onCloseModal();
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <Modal show="true" onHide={onCloseModal}>
            <Modal.Header closeButton>
                <Modal.Title>Составление заявки</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Row className="mt-1">
                    <FloatingLabel controlId="floatingCredit" isInvalid={isCreditInvalid} label={creditLabel}>
                        <Form.Select isInvalid={isCreditInvalid} onChange={(e) => setCredit(e.target.value)}>
                            <option value={null}>Выберите кредит</option>
                            {!!credits && credits.length !== 0 && credits.map((credit, index) => (
                                <option key={index} value={credit._id} selected={credit._id === creditId}>
                                    {credit.name + "(" + credit.percent + "%, " + credit.minSum + " - " + credit.maxSum + " BYN)"}
                                </option>
                            ))}
                        </Form.Select>
                    </FloatingLabel>
                </Row>

                <FloatingLabel className="mt-3" controlId="floatingDescription" isInvalid={isDescriptionInvalid} label={descriptionLabel}>
                    <Form.Control type="text" isInvalid={isDescriptionInvalid} placeholder="description" value={description} onChange={(e) => setDescription(e.target.value)} />
                </FloatingLabel>

                <FloatingLabel className="mt-3" controlId="floatingSum" isInvalid={isSumInvalid} label={sumLabel}>
                    <Form.Control type="text" isInvalid={isSumInvalid} placeholder="sum" value={sum} onChange={(e) => setSum(e.target.value)} />
                </FloatingLabel>

                <Row className='mt-4 justify-content-center'>
                    <Button className='col-5 btn-main' onClick={onSave}>Подать заявку</Button>
                </Row>
            </Modal.Body>
        </Modal>
    );
}

export default OrderModal;