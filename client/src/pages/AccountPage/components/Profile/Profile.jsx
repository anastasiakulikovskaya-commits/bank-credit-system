import "./style.css";
import { Container, Row, Col, FloatingLabel, Form, Button } from "react-bootstrap";
import React, { useState, useEffect } from "react";
import { storage, API_BASE_URL } from "../../../../config";
import {format} from "date-fns";

function Profile() {
    const [id, setId] = useState(null);
    const [firstname, setFirstname] = useState("");
    const [lastname, setLastname] = useState("");
    const [surname, setSurname] = useState("");
    const [birth, setBirth] = useState("");
    const [telephone, setTelephone] = useState("");
    const [email, setEmail] = useState("");
    const [salary, setSalary] = useState("");
    const [company, setCompany] = useState("");
    const [position, setPosition] = useState("");
    const [passportNumber, setPassportNumber] = useState("");
    const [passportIdentification, setPassportIdentification] = useState("");
    const [passportDate, setPassportDate] = useState("");
    const [passportPlace, setPassportPlace] = useState("");

    const [isFirstnameInvalid, setFirstnameInvalid] = useState(false);
    const [firstnameLabel, setFirstnameLabel] = useState("Имя");

    const [isSurnameInvalid, setSurnameInvalid] = useState(false);
    const [surnameLabel, setSurnameLabel] = useState("Фамилия");

    const [isBirthInvalid, setBirthInvalid] = useState(false);
    const [birthLabel, setBirthLabel] = useState("Дата рождения");

    const [isTelephoneInvalid, setTelephoneInvalid] = useState(false);
    const [telephoneLabel, setTelephoneLabel] = useState("Телефон (необязательно)");

    const [isEmailInvalid, setEmailInvalid] = useState(false);
    const [emailLabel, setEmailLabel] = useState("Дополнительная почта (необязательно)");

    const [isSalaryInvalid, setSalaryInvalid] = useState(false);
    const [salaryLabel, setSalaryLabel] = useState("Размер ЗП после вычета налогов (в BYN)");

    const [isCompanyInvalid, setCompanyInvalid] = useState(false);
    const [companyLabel, setCompanyLabel] = useState("Место работы");

    const [isPositionInvalid, setPositionInvalid] = useState(false);
    const [positionLabel, setPositionLabel] = useState("Должность");

    const [isPassportNumberInvalid, setPassportNumberInvalid] = useState(false);
    const [passportNumberLabel, setPassportNumberLabel] = useState("Серийный номер паспорта");

    const [isPassportIdentificationInvalid, setPassportIdentificationInvalid] = useState(false);
    const [passportIdentificationLabel, setPassportIdentificationLabel] = useState("Идентификационный номер паспорта");

    const [isPassportDateInvalid, setPassportDateInvalid] = useState(false);
    const [passportDateLabel, setPassportDateLabel] = useState("Дата выдачи паспорта");

    const [isPassportPlaceInvalid, setPassportPlaceInvalid] = useState(false);
    const [passportPlaceLabel, setPassportPlaceLabel] = useState("Кем паспорт выдан");

    const fetchProfile = async () => {

        try {
            const url = API_BASE_URL + "profile-info/account/" + storage.getItem("id");
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    authorization: `Bearer ${storage.getItem("token")}`,
                }
            });

            const responseData = await response.json();

            if (!responseData.keyword) {
                setId(responseData._id);
                setFirstname(responseData.firstname);
                setSurname(responseData.surname);
                setLastname(responseData.lastname);
                setBirth(responseData.birth);
                setTelephone(responseData.telephone);
                setEmail(responseData.email);
                setSalary(responseData.salary);
                setCompany(responseData.company);
                setPosition(responseData.position);
                setPassportNumber(responseData.passportNumber);
                setPassportIdentification(responseData.passportIdentification);
                setPassportDate(responseData.passportDate);
                setPassportPlace(responseData.passportPlace);
            }
            else if (responseData.keyword === "ACCOUNT_ID") {
                alert("Пожалуйста, заполните данные профиля!");
            }
        } catch (error) {
            console.error(error);
        }
    }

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

    const onSave = async () => {
        let isInvalid =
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

        try {
            const url = API_BASE_URL + "profile-info";
            const response = await fetch(url, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${storage.getItem("token")}`,
                },
                body: JSON.stringify({
                    id: id,
                    firstname: firstname,
                    surname: surname,
                    lastname: lastname,
                    birth: birth,
                    telephone: telephone,
                    email: email,
                    salary: salary,
                    company: company,
                    position: position,
                    passportNumber: passportNumber,
                    passportIdentification: passportIdentification,
                    passportDate: passportDate,
                    passportPlace: passportPlace
                }),
            });

            const responseData = await response.json();

            if (!responseData.keyword) {
                setId(responseData._id);
                setFirstname(responseData.firstname);
                setSurname(responseData.surname);
                setLastname(responseData.lastname);
                setBirth(responseData.birth);
                setTelephone(responseData.telephone);
                setEmail(responseData.email);
                setSalary(responseData.salary);
                setCompany(responseData.company);
                setPosition(responseData.position);
                setPassportNumber(responseData.passportNumber);
                setPassportIdentification(responseData.passportIdentification);
                setPassportDate(responseData.passportDate);
                setPassportPlace(responseData.passportPlace);
                alert("Сохранено!");
            }
            else if (responseData.keyword === "ID") {
                console.error(responseData.message);
            }
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        fetchProfile();
    }, []);

    return (
        <Container className="mt-3">
            <Row className="justify-content-start">
                <Col className="col-auto">
                    <p className='fs-5 fw-bold'>Личный профиль:</p>
                </Col>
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
                    <Form.Control isInvalid={isBirthInvalid} type="date" placeholder="birth" value={!!birth && format(new Date(birth), 'yyyy-MM-dd')} onChange={(e) => setBirth(e.target.value)} />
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
                    <Form.Control isInvalid={isPassportDateInvalid} type="date" placeholder="passportDate" value={!!passportDate && format(new Date(passportDate), 'yyyy-MM-dd')} onChange={(e) => setPassportDate(e.target.value)} />
                </FloatingLabel>
            </Row>

            <Row className="mt-1">
                <FloatingLabel controlId="floatingPassportPlace" isInvalid={isPassportPlaceInvalid} label={passportPlaceLabel} className="mt-3">
                    <Form.Control isInvalid={isPassportPlaceInvalid} type="text" placeholder="passportPlace" value={passportPlace} onChange={(e) => setPassportPlace(e.target.value)} />
                </FloatingLabel>
            </Row>
            <Row className="mt-3 mb-3">
                <Col className="col-auto">
                    <Button variant="main" onClick={() => { onSave() }}>Сохранить</Button>
                </Col>
            </Row>
        </Container>
    );
}

export default Profile;