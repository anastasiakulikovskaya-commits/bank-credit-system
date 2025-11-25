import './style.css'
import {Container, Row, Col} from 'react-bootstrap';

const MainPage = () => {
    return ( 
        <Container>
            <Row className='mt-5 justify-content-center'>
                <Col className='col-auto'>
                    <p className='fs-5 fw-bold'>Выдача кредитов физическим лицам</p>
                </Col>
            </Row>
        </Container>
     );
}
 
export default MainPage;