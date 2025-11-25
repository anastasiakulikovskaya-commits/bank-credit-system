import "./style.css";
import React, { useState } from "react";
import { Modal, Form, Button, Row, Col, Container, FloatingLabel } from 'react-bootstrap';
import { API_BASE_URL } from "../../../../config";

function CheckKeyContent({ setState, username, password }) {
    const [key, setKey] = useState("");

    const [isKeyInvalid, setKeyInvalid] = useState(false);
    const [keyLabel, setKeyLabel] = useState("Ключ регистрации");

    const [firstname, setFirstname] = useState("");

    const [isFirstnameInvalid, setFirstnameInvalid] = useState(false);
    const [firstnameLabel, setFirstnameLabel] = useState("Имя");

    const [surname, setSurname] = useState("");

    const [isSurnameInvalid, setSurnameInvalid] = useState(false);
    const [surnameLabel, setSurnameLabel] = useState("Фамилия");

    const [lastname, setLastname] = useState("");

    const [birth, setBirth] = useState("");

    const [isBirthInvalid, setBirthInvalid] = useState(false);
    const [birthLabel, setBirthLabel] = useState("Дата рождения");

    const [telephone, setTelephone] = useState("");

    const [isTelephoneInvalid, setTelephoneInvalid] = useState(false);
    const [telephoneLabel, setTelephoneLabel] = useState("Телефон (необязательно)");

    const [email, setEmail] = useState("");

    const [isEmailInvalid, setEmailInvalid] = useState(false);
    const [emailLabel, setEmailLabel] = useState("Дополнительная почта (необязательно)");

    const [salary, setSalary] = useState("");

    const [isSalaryInvalid, setSalaryInvalid] = useState(false);
    const [salaryLabel, setSalaryLabel] = useState("Размер ЗП после вычета налогов (в BYN)");

    const [company, setCompany] = useState("");

    const [isCompanyInvalid, setCompanyInvalid] = useState(false);
    const [companyLabel, setCompanyLabel] = useState("Место работы");

    const [position, setPosition] = useState("");

    const [isPositionInvalid, setPositionInvalid] = useState(false);
    const [positionLabel, setPositionLabel] = useState("Должность");

    const [passportNumber, setPassportNumber] = useState("");

    const [isPassportNumberInvalid, setPassportNumberInvalid] = useState(false);
    const [passportNumberLabel, setPassportNumberLabel] = useState("Серийный номер паспорта");

    const [passportIdentification, setPassportIdentification] = useState("");

    const [isPassportIdentificationInvalid, setPassportIdentificationInvalid] = useState(false);
    const [passportIdentificationLabel, setPassportIdentificationLabel] = useState("Идентификационный номер паспорта");

    const [passportDate, setPassportDate] = useState("");

    const [isPassportDateInvalid, setPassportDateInvalid] = useState(false);
    const [passportDateLabel, setPassportDateLabel] = useState("Дата выдачи паспорта");

    const [passportPlace, setPassportPlace] = useState("");

    const [isPassportPlaceInvalid, setPassportPlaceInvalid] = useState(false);
    const [passportPlaceLabel, setPassportPlaceLabel] = useState("Кем паспорт выдан");

    function isDouble(value) {
        return /^\d+(\.\d+)?$/.test(value);
    }

    function isAtLeast18YearsOld(inputDate) {
        const currentDate = new Date();
        const minimumDate = new Date(
          currentDate.getFullYear() - 18,
          currentDate.getMonth(),
          currentDate.getDate()
        );
      
        return new Date(inputDate) <= minimumDate;
    }

    function isDateInPast(inputDate) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
      
        return new Date(inputDate) < today;
      }

    const onSignUp = async () => {
        let isInvalid =
        key.length === 0 ||
        firstname.length === 0 ||     
        surname.length === 0 ||     
        birth.length === 0 ||     
        salary.length === 0 ||     
        company.length === 0 ||     
        position.length === 0 ||     
        passportNumber.length === 0 ||     
        passportIdentification.length === 0 ||     
        passportDate.length === 0 ||     
        passportPlace.length === 0        
        ;

        setKeyInvalid(isInvalid);
        setKeyLabel(isInvalid ? "Ввод обязателен!" : "Ключ регистрации");

        setFirstnameInvalid(isInvalid);
        setFirstnameLabel(isInvalid ? "Ввод обязателен!" : "Имя");

        setSurnameInvalid(isInvalid);
        setSurnameLabel(isInvalid ? "Ввод обязателен!" : "Фамилия");

        setBirthInvalid(isInvalid);
        setBirthLabel(isInvalid ? "Ввод обязателен!" : "Дата рождения");

        setSalaryInvalid(isInvalid);
        setSalaryLabel(isInvalid ? "Ввод обязателен!" : "Размер ЗП после вычета налогов (в BYN)");

        setCompanyInvalid(isInvalid);
        setCompanyLabel(isInvalid ? "Ввод обязателен!" : "Место работы");

        setPositionInvalid(isInvalid);
        setPositionLabel(isInvalid ? "Ввод обязателен!" : "Должность");

        setPassportNumberInvalid(isInvalid);
        setPassportNumberLabel(isInvalid ? "Ввод обязателен!" : "Серийный номер паспорта");

        setPassportIdentificationInvalid(isInvalid);
        setPassportIdentificationLabel(isInvalid ? "Ввод обязателен!" : "Идентификационный номер паспорта");

        setPassportDateInvalid(isInvalid);
        setPassportDateLabel(isInvalid ? "Ввод обязателен!" : "Дата выдачи паспорта");

        setPassportPlaceInvalid(isInvalid);
        setPassportPlaceLabel(isInvalid ? "Ввод обязателен!" : "Кем паспорт выдан");

        if (isInvalid)
            return;

        isInvalid = !isAtLeast18YearsOld(birth);
        setBirthInvalid(isInvalid);
        setBirthLabel(isInvalid ? "Мы не сотрудничаем с лицами до 18 лет!" : "Дата рождения");

        if (isInvalid)
            return;

        isInvalid = !isDateInPast(passportDate);
        setPassportDateInvalid(isInvalid);
        setPassportDateLabel(isInvalid ? "Некорректный ввод!" : "Дата выдачи паспорта");

        if (isInvalid)
            return;

        isInvalid = !!telephone && !(/^\+375\d{9}$/.test(telephone)) && telephone.length !== 0;
        setTelephoneInvalid(isInvalid);
        setTelephoneLabel(isInvalid ? "Некорректный ввод!" : "Телефон (необязательно)");

        if (isInvalid)
            return;

        isInvalid = !!email && !(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) && email.length !== 0;
        setEmailInvalid(isInvalid);
        setEmailLabel(isInvalid ? "Некорректный ввод!" : "Дополнительная почта (необязательно)");

        if (isInvalid)
            return;

        isInvalid = !isDouble(salary);
        setSalaryInvalid(isInvalid);
        setSalaryLabel(isInvalid ? "Некорректный ввод!" : "Размер ЗП после вычета налогов (в BYN)");

        if (isInvalid)
            return;

        const url = API_BASE_URL + "account/check-key";

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    password,
                    key,
                    firstname,
                    surname,
                    lastname,
                    birth,
                    telephone,
                    email,
                    salary,
                    company,
                    position,
                    passportNumber,
                    passportIdentification,
                    passportDate,
                    passportPlace
                }),
            });

            const responseData = await response.json();

            if (!responseData.keyword) {
                setState("signIn");
            }
            else if (responseData.keyword === "KEY") {
                setKeyInvalid(true);
                setKeyLabel("Некоррентный ключ!");
            }
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <>
            <Modal.Header closeButton>
                <Modal.Title>Регистрация</Modal.Title>
            </Modal.Header>
            <Modal.Body className="bg-white-50">
                <Form>
                    <Container>
                        <Row>
                            <FloatingLabel controlId="floatingUsername" label="Эл. почта">
                                <Form.Control className="disabled" type="email" placeholder="name@example.com" value={username} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingPassword" label="Пароль" className="mt-3">
                                <Form.Control className="disabled" type="password" placeholder="password" value={password} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingRepeat" label="Повтор пароля" className="mt-3">
                                <Form.Control className="disabled" type="password" placeholder="password" value={password} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingKey" isInvalid={isKeyInvalid} label={keyLabel} className="mt-3">
                                <Form.Control isInvalid={isKeyInvalid} type="text" placeholder="text" aria-describedby="keyHelpBlock" value={key} onChange={(e) => setKey(e.target.value)} />
                            </FloatingLabel>
                            <Form.Text id="keyHelpBlock" muted>
                                Вам на почту был выслан регистрационный ключ. Пожалуйста, введите его в поле выше.
                            </Form.Text>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingSurname" isInvalid={isSurnameInvalid} label={surnameLabel} className="mt-3">
                                <Form.Control isInvalid={isSurnameInvalid} type="text" placeholder="surname" value={surname} onChange={(e) => setSurname(e.target.value)} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingFirstname" isInvalid={isFirstnameInvalid} label={firstnameLabel} className="mt-3">
                                <Form.Control isInvalid={isFirstnameInvalid} type="text" placeholder="firstname" value={firstname} onChange={(e) => setFirstname(e.target.value)} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingLastname" label="Отчество (если есть)" className="mt-3">
                                <Form.Control type="text" placeholder="lastname" value={lastname} onChange={(e) => setLastname(e.target.value)} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingBirth" isInvalid={isBirthInvalid} label={birthLabel} className="mt-3">
                                <Form.Control isInvalid={isBirthInvalid} type="date" placeholder="birth" value={birth} onChange={(e) => setBirth(e.target.value)} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingTelephone" isInvalid={isTelephoneInvalid} label={telephoneLabel} className="mt-3">
                                <Form.Control isInvalid={isTelephoneInvalid} type="text" placeholder="telephone" value={telephone} onChange={(e) => setTelephone(e.target.value)} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingEmail" isInvalid={isEmailInvalid} label={emailLabel} className="mt-3">
                                <Form.Control isInvalid={isEmailInvalid} type="email" placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingSalary" isInvalid={isSalaryInvalid} label={salaryLabel} className="mt-3">
                                <Form.Control isInvalid={isSalaryInvalid} type="text" placeholder="salary" value={salary} onChange={(e) => setSalary(e.target.value)} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingCompany" isInvalid={isCompanyInvalid} label={companyLabel} className="mt-3">
                                <Form.Control isInvalid={isCompanyInvalid} type="text" placeholder="company" value={company} onChange={(e) => setCompany(e.target.value)} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingPosition" isInvalid={isPositionInvalid} label={positionLabel} className="mt-3">
                                <Form.Control isInvalid={isPositionInvalid} type="text" placeholder="position" value={position} onChange={(e) => setPosition(e.target.value)} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingPassportNumber" isInvalid={isPassportNumberInvalid} label={passportNumberLabel} className="mt-3">
                                <Form.Control isInvalid={isPassportNumberInvalid} type="text" placeholder="passportNumber" value={passportNumber} onChange={(e) => setPassportNumber(e.target.value)} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingPassportIdentification" isInvalid={isPassportIdentificationInvalid} label={passportIdentificationLabel} className="mt-3">
                                <Form.Control isInvalid={isPassportIdentificationInvalid} type="text" placeholder="passportIdentification" value={passportIdentification} onChange={(e) => setPassportIdentification(e.target.value)} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingPassportDate" isInvalid={isPassportDateInvalid} label={passportDateLabel} className="mt-3">
                                <Form.Control isInvalid={isPassportDateInvalid} type="date" placeholder="passportDate" value={passportDate} onChange={(e) => setPassportDate(e.target.value)} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-1">
                            <FloatingLabel controlId="floatingPassportPlace" isInvalid={isPassportPlaceInvalid} label={passportPlaceLabel} className="mt-3">
                                <Form.Control isInvalid={isPassportPlaceInvalid} type="text" placeholder="passportPlace" value={passportPlace} onChange={(e) => setPassportPlace(e.target.value)} />
                            </FloatingLabel>
                        </Row>

                        <Row className="mt-3 justify-content-start">

                            <Col className="col-auto">
                                <Button className="button btn-main" onClick={onSignUp}>Отправить</Button>
                            </Col>
                        </Row>

                    </Container>
                </Form>
            </Modal.Body>
        </>
    );
}

export default CheckKeyContent;