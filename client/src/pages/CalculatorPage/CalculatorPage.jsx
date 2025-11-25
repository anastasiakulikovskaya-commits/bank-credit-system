import "./style.css";
import { API_BASE_URL } from "../../config";
import React, { useState, useEffect } from "react";
import { Container, Col, Row, Form, Button, FloatingLabel } from 'react-bootstrap';

function CreditsPage() {
    const [credits, setCredits] = useState(null);

    const [creditId, setCredit] = useState("");
    const [duration, setDuration] = useState("");
    const [sum, setSum] = useState("");

    const [isCreditInvalid, setCreditInvalid] = useState(false);
    const [creditLabel, setCreditLabel] = useState("Кредит");

    const [isDurationInvalid, setDurationInvalid] = useState(false);
    const [durationLabel, setDurationLabel] = useState("Длительность в годах");

    const [isSumInvalid, setSumInvalid] = useState(false);
    const [sumLabel, setSumLabel] = useState("Сумма в BYN");

    const [totalSum, setTotalSum] = useState("");
    const [monthPay, setMonthPay] = useState("");
    const [minSalary, setMinSalary] = useState("");

    const [payments, setPayments] = useState([]);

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

    const onCalculate = async () => {
        let isInvalid = !creditId || duration.length === 0 || sum.length === 0;

        setCreditInvalid(isInvalid);
        setCreditLabel(isInvalid ? "Заполните поле!" : "Кредит");

        setDurationInvalid(isInvalid);
        setDurationLabel(isInvalid ? "Заполните поле!" : "Длительность в годах");

        setSumInvalid(isInvalid);
        setSumLabel(isInvalid ? "Заполните поле!" : "Сумма в BYN");

        if (isInvalid)
            return;

        isInvalid = !isDouble(duration);

        setDurationInvalid(isInvalid);
        setDurationLabel(isInvalid ? "Некорректный ввод!" : "Длительность в годах");

        if (isInvalid)
            return;

        isInvalid = duration <= 0;

        setDurationInvalid(isInvalid);
        setDurationLabel(isInvalid ? "Некорректный ввод!" : "Длительность в годах");

        if (isInvalid)
            return;

        isInvalid = !isDouble(sum);

        setSumInvalid(isInvalid);
        setSumLabel(isInvalid ? "Некорректный ввод!" : "Сумма в BYN");

        if (isInvalid)
            return;

        let credit = null;
        for (let i of credits)
            if (i._id === creditId)
                credit = i;

        isInvalid = sum < credit.minSum || sum > credit.maxSum;

        setSumInvalid(isInvalid);
        setSumLabel(isInvalid ? "Сумма не в диапазоне " + credit.minSum + " - " + credit.maxSum + " BYN" : "Сумма в BYN");

        if (isInvalid)
            return;

        let newPayments = [];
        let monthSum = sum / 12 / duration;

        let tempSum = sum;
        let last = sum;
        for (let i = 0; i < duration * 12; i += 1) {  
            let percents = parseFloat(last * (credit.percent / 100 / 12))
            last = parseFloat(last) - monthSum + parseFloat(last * (credit.percent / 100 / 12))
            tempSum = parseFloat(tempSum) + parseFloat(last * (credit.percent / 100 / 12)) + parseFloat(monthSum)
            newPayments.push({ credit: monthSum, percents: percents })
        }

        setPayments(newPayments);
        setTotalSum(tempSum);
        setMonthPay(tempSum / 12 / duration);
        setMinSalary(tempSum / 12 / duration / 0.6)
    }

    return (
        <Container>
            <Row className="mt-1 justify-content-center">
                <Col className="col-auto">
                    <p className="fs-3 fw-bold">Калькулятор кредитов</p>
                </Col>
            </Row>

            <Row className="mt-3 justify-content-center">
                <Col className="col-6">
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
                </Col>
            </Row>

            <Row className="mt-3 justify-content-center">
                <Col className="col-6">
                    <FloatingLabel controlId="floatingDuration" isInvalid={isDurationInvalid} label={durationLabel}>
                        <Form.Control type="number" isInvalid={isDurationInvalid} placeholder="duration" value={duration} onChange={(e) => setDuration(e.target.value)} />
                    </FloatingLabel>
                </Col>
            </Row>

            <Row className="mt-3 justify-content-center">
                <Col className="col-6">
                    <FloatingLabel className="mt-3" controlId="floatingSum" isInvalid={isSumInvalid} label={sumLabel}>
                        <Form.Control type="text" isInvalid={isSumInvalid} placeholder="sum" value={sum} onChange={(e) => setSum(e.target.value)} />
                    </FloatingLabel>
                </Col>
            </Row>

            <Row className='mt-4 justify-content-center'>
                <Button className='col-3 btn-main' onClick={onCalculate}>Вычислить</Button>
            </Row>

            {totalSum.length !== 0 && (
                <>
                    <Row className='mt-4 justify-content-center'>
                        <Col className="col-auto">
                            <p className="fw-4 fs-bold">Общая сумма выплат: </p>
                        </Col>
                        <Col className="col-auto">
                            <p className="fw-4 fs-bold text-main">{parseFloat(totalSum).toFixed(2)} BYN</p>
                        </Col>
                    </Row>
                    <Row className='mt-2 justify-content-center'>
                        <Col className="col-auto">
                            <p className="fw-4 fs-bold">Ежемесячная выплата: </p>
                        </Col>
                        <Col className="col-auto">
                            <p className="fw-4 fs-bold text-main">{parseFloat(monthPay).toFixed(2)} BYN</p>
                        </Col>
                    </Row>
                    <Row className='mt-4 justify-content-center'>
                        <Col className="col-auto">
                            <p className="fw-4 fs-bold">Минимальная ЗП, допустимая для одобрения: </p>
                        </Col>
                        <Col className="col-auto">
                            <p className="fw-4 fs-bold text-main">{parseFloat(minSalary).toFixed(2)} BYN</p>
                        </Col>
                    </Row>
                    <Row className="mt-4 justify-content-center">
                        <Col className="col-auto">
                            <p className="fw-4 fs-bold">Выплаты по месяцам: </p>
                        </Col>
                        <Col className="col-auto">
                            <ol>
                                {!!payments && payments.length !== 0 && payments.map((payment, index) => (
                                    <li>
                                        <p className="fw-4 fs-bold text-main">{payment.credit.toFixed(2)} BYN - по основному долгу, {payment.percents.toFixed(2)} BYN - по процентам</p>
                                    </li>
                                ))}
                            </ol>
                        </Col>
                    </Row>
                </>
            )}
        </Container>
    );
}

export default CreditsPage;