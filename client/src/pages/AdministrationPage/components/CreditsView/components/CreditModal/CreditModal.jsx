import "./style.css";
import React, { useState } from 'react';
import { Row, FloatingLabel, Form, Button, Modal } from 'react-bootstrap';
import { API_BASE_URL, storage } from '../../../../../../config';

function CreditModal({onCloseModal}) {
    const [name, setName] = useState("");
    const [type, setType] = useState("");
    const [description, setDescription] = useState("");
    const [minSum, setMinSum] = useState("");
    const [maxSum, setMaxSum] = useState("");
    const [duration, setDuration] = useState("");
    const [percent, setPercent] = useState("");

    const [isNameInvalid, setNameInvalid] = useState(false);
    const [nameLabel, setNameLabel] = useState("Название");

    const [isTypeInvalid, setTypeInvalid] = useState(false);
    const [typeLabel, setTypeLabel] = useState("Тип кредита");

    const [isDescriptionInvalid, setDescriptionInvalid] = useState(false);
    const [descriptionLabel, setDescriptionLabel] = useState("Описание");

    const [isMinSumInvalid, setMinSumInvalid] = useState(false);
    const [minSumLabel, setMinSumLabel] = useState("Минимальная сумма в BYN");

    const [isMaxSumInvalid, setMaxSumInvalid] = useState(false);
    const [maxSumLabel, setMaxSumLabel] = useState("Максимальная сумма в BYN");

    const [isDurationInvalid, setDurationInvalid] = useState(false);
    const [durationLabel, setDurationLabel] = useState("Срок");

    const [isPercentInvalid, setPercentInvalid] = useState(false);
    const [percentLabel, setPercentLabel] = useState("Процент");

    function isDouble(value) {
        return /^\d+(\.\d+)?$/.test(value);
    }

    const onSave = async () => {
        let isInvalid =
        name.length === 0 ||     
        type.length === 0 ||     
        description.length === 0 ||     
        minSum.length === 0 ||     
        maxSum.length === 0 ||     
        duration.length === 0 ||       
        percent.length === 0        
        ;

        setNameInvalid(isInvalid);
        setNameLabel(isInvalid ? "Ввод обязателен!" : "Название");

        setTypeInvalid(isInvalid);
        setTypeLabel(isInvalid ? "Ввод обязателен!" : "Тип кредита");

        setDescriptionInvalid(isInvalid);
        setDescriptionLabel(isInvalid ? "Ввод обязателен!" : "Описание");

        setMinSumInvalid(isInvalid);
        setMinSumLabel(isInvalid ? "Ввод обязателен!" : "Минимальная сумма в BYN");

        setMaxSumInvalid(isInvalid);
        setMaxSumLabel(isInvalid ? "Ввод обязателен!" : "Максимальная сумма в BYN");

        setDurationInvalid(isInvalid);
        setDurationLabel(isInvalid ? "Ввод обязателен!" : "Срок");

        setPercentInvalid(isInvalid);
        setPercentLabel(isInvalid ? "Ввод обязателен!" : "Процент");

        if (isInvalid)
            return;

        isInvalid = !isDouble(minSum);
        setMinSumInvalid(isInvalid);
        setMinSumLabel(isInvalid ? "Некорректный ввод!" : "Минимальная сумма в BYN");

        if (isInvalid)
            return;

        isInvalid = !isDouble(maxSum);
        setMaxSumInvalid(isInvalid);
        setMaxSumLabel(isInvalid ? "Некорректный ввод!" : "Максимальная сумма в BYN");

        if (isInvalid)
            return;

        isInvalid = !isDouble(percent) || percent < 0;
        setPercentInvalid(isInvalid);
        setPercentLabel(isInvalid ? "Некорректный ввод!" : "Процент");

        if (isInvalid)
            return;

        const url = API_BASE_URL + "credit";

        try {
            await fetch(url, {
                method: "POST",
                headers: {
                    'Authorization': `Bearer ${storage.getItem('token')}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: null,
                    name: name,
                    type: type, 
                    description: description,
                    minSum: minSum,
                    maxSum: maxSum,
                    duration: duration,
                    percent: percent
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
                <Modal.Title>Добавление</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <FloatingLabel controlId="floatingName" isInvalid={isNameInvalid} label={nameLabel}>
                    <Form.Control isInvalid={isNameInvalid} type="text" placeholder="name" value={name} onChange={(e) => setName(e.target.value)} />
                </FloatingLabel>

                <FloatingLabel className="mt-3" controlId="floatingType" isInvalid={isTypeInvalid} label={typeLabel}>
                    <Form.Control isInvalid={isTypeInvalid} type="text" placeholder="type" value={type} onChange={(e) => setType(e.target.value)} />
                </FloatingLabel>

                <FloatingLabel className="mt-3" controlId="floatingDescription" isInvalid={isDescriptionInvalid} label={descriptionLabel}>
                    <Form.Control isInvalid={isDescriptionInvalid} type="text" placeholder="description" value={description} onChange={(e) => setDescription(e.target.value)} />
                </FloatingLabel>

                <FloatingLabel className="mt-3" controlId="floatingMinSum" isInvalid={isMinSumInvalid} label={minSumLabel}>
                    <Form.Control isInvalid={isMinSumInvalid} type="text" placeholder="minSum" value={minSum} onChange={(e) => setMinSum(e.target.value)} />
                </FloatingLabel>

                <FloatingLabel className="mt-3" controlId="floatingMaxSum" isInvalid={isMaxSumInvalid} label={maxSumLabel}>
                    <Form.Control isInvalid={isMaxSumInvalid} type="text" placeholder="maxSum" value={maxSum} onChange={(e) => setMaxSum(e.target.value)} />
                </FloatingLabel>

                <FloatingLabel className="mt-3" controlId="floatingDuration" isInvalid={isDurationInvalid} label={durationLabel}>
                    <Form.Control isInvalid={isDurationInvalid} type="text" placeholder="duration" value={duration} onChange={(e) => setDuration(e.target.value)} />
                </FloatingLabel>

                <FloatingLabel className="mt-3" controlId="floatingPercent" isInvalid={isPercentInvalid} label={percentLabel}>
                    <Form.Control isInvalid={isPercentInvalid} type="text" placeholder="percent" value={percent} onChange={(e) => setPercent(e.target.value)} />
                </FloatingLabel>

                <Row className='mt-4 justify-content-center'>
                    <Button className='col-5 btn-main' onClick={onSave}>Сохранить</Button>
                </Row>
            </Modal.Body>
        </Modal>
    );
}

export default CreditModal;