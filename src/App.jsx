import {BrowserRouter, Routes, Route, Link} from 'react-router';
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import './App.css';

function Home() {
    return <div>
        <span className="fs-1">Мисте́цтво</span>
        <span className="fs-4"> - галузь людської культури, в якій за допомогою знаків через конкретні о́брази світу  виражаються його узагальнені сенси. Зазвичай поділяється на літературу, образотворче мистецтво, декоративно-ужиткове, сценічне, музику та архітектуру.</span>
    </div>
}

function Bio() {
    return <div className="d-flex flex-column gap-5">
        <h1>Казими́р Севери́нович Мале́вич (1879 – 1935)</h1>
        <div className="d-flex flex-row align-items-center gap-5">
            <img src="https://uinp.gov.ua/storage/app/public/uploads/2019-02-07/13/ue21549544610U9S.jpeg"/>
            <p className="fs-4">1879, 23 лютого – у Києві народився Казимир Малевич, художник-авангардист та теоретик мистецтва, основоположник супрематизму, автор однієї із найвідоміших картин ХХ ст. "Чорний квадрат". Він тричі безуспішно намагався вступити до Московського училища живопису.</p>
        </div>
        <div>
            <h2>Походження</h2>
            <p className="fs-4">Його батько, Северин Антонович Малевич (1844-1902), шляхтич Волинської губернії Житомирського повіту, родом із містечка Турбова Подільської губернії, служив керуючим на цукроварених заводах відомого промисловця Миколи Терещенка. Мати, Людвіга Олександрівна (1858—1942), у дівоцтві Галиновська (дочка Олександра та Юлії, уродженої Федорович, Галиновських), була домогосподаркою. Вінчалися вони в Києві 26 лютого (10 березня) 1878 року. Казимир став їх первістком. У родині було ще чотири сини (Антон, Болеслав, Броніслав, Мечислав) і чотири дочки (Марія, Ванда, Северина, Вікторія). Всього у подружжя Малевичів народилося чотирнадцять дітей, але тільки дев'ять з них дожили до зрілого віку.</p>
        </div>
        <div>
            <h2>Дитинство</h2>
            <p className="fs-4">Дитячі роки Казимира пройшли в українському селі. До 12 років у Моївці Ямпольського повіту Подільської губернії, потім у Пархомівці, Волчці, Білопіллі; далі до 17 років він переважно залишався в Конотопі. У 1895—1896 роках відвідував Київську малювальну школу М. І. Мурашка, навчаючись у М. К. Пимоненка.</p>
        </div>
    </div>
}

function MostFamousPicture() {
    return <div className="d-flex flex-column align-items-center gap-5">
        <img className="page-image" src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/%D0%A7%D1%91%D1%80%D0%BD%D1%8B%D0%B9_%D1%81%D1%83%D0%BF%D1%80%D0%B5%D0%BC%D0%B0%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D0%B2%D0%B0%D0%B4%D1%80%D0%B0%D1%82._1915._%D0%93%D0%A2%D0%93.png/960px-%D0%A7%D1%91%D1%80%D0%BD%D1%8B%D0%B9_%D1%81%D1%83%D0%BF%D1%80%D0%B5%D0%BC%D0%B0%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D0%B2%D0%B0%D0%B4%D1%80%D0%B0%D1%82._1915._%D0%93%D0%A2%D0%93.png"/>
        <h1>Чорний супрематичний квадрат</h1>
        <p className="fs-4">Картина Казимира Малевича, створена в 1915 році. Це одна з найвідоміших картин у світовому мистецтві. Входить до циклу супрематичних робіт Малевича, в яких художник досліджував базові можливості кольору і композиції; є, за задумом, частиною триптиху, до складу якого також входять «Чорне коло» і «Чорний хрест».</p>
    </div>
}

function Gallery() {
    return <div>
        <h1 className="text-center">Галерея картин Малевича</h1>
        <Container className="d-grid gap-3 justify-content-center">
            <Row>
                <Col><img className="page-image" src="https://print4you.com.ua/upload/resize_cache/iblock/ae7/640_400_1/ae7373d7a808690dc8fe4799d9c1b1f6.jpg"/></Col>
                <Col><img className="page-image" src="https://print4you.com.ua/upload/resize_cache/iblock/23c/640_400_1/23c653e9d220983d811912458e9a470d.jpg"/></Col>
            </Row>
            <Row>
                <Col><img className="page-image" src="https://print4you.com.ua/upload/resize_cache/iblock/585/640_400_1/58537c00fbda1161359479dc6f94252d.jpg"/></Col>
                <Col><img className="page-image" src="https://print4you.com.ua/upload/resize_cache/iblock/ab2/640_400_1/ab27e7f8bca81673d280b41e0a472d73.jpg"/></Col>
            </Row>
            <Row>
                <Col><img className="page-image" src="https://print4you.com.ua/upload/resize_cache/iblock/6f2/640_400_1/6f24d12caeab2c102c8bec44be92bbae.jpg"/></Col>
                <Col><img className="page-image" src="https://print4you.com.ua/upload/resize_cache/iblock/0ed/640_400_1/0eda65d7e106e66e0fa28cc28ffd7674.jpg"/></Col>
            </Row>
            <Row>
                <Col><img className="page-image" src="https://print4you.com.ua/upload/resize_cache/iblock/0aa/640_400_1/0aa60469de06dbebe22a906316ad34f8.jpg"/></Col>
                <Col><img className="page-image" src="https://print4you.com.ua/upload/resize_cache/iblock/263/640_400_1/263ae792e72467eb8cc818c46538aa23.jpg"/></Col>
            </Row>
        </Container>
    </div>
}

function App() {
    return (
        <BrowserRouter>
            <nav className="nav">
                <ul className="nav-list">
                    <li className="nav-item"><Link to="/" className="nav-link">Головна</Link></li>
                    <li className="nav-item"><Link to="/bio" className="nav-link">Біографія</Link></li>
                    <li className="nav-item"><Link to="/most-famous-picture" className="nav-link">Найвідоміша картина</Link></li>
                    <li className="nav-item"><Link to="/gallery" className="nav-link">Галерея</Link></li>
                </ul>
            </nav>
            <main className="content">
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/bio" element={<Bio/>}/>
                    <Route path="/most-famous-picture" element={<MostFamousPicture/>}/>
                    <Route path="/gallery" element={<Gallery/>}/>
                    <Route path="*" element={<Home/>}/>
                </Routes>
            </main>
        </BrowserRouter>
    );
}

export default App;