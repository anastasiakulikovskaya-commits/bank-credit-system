import "./style.css";
import React, {useState} from "react";
import SecondaryNavigationBar from "../../components/SecondaryNavigationBar/SecondaryNavigationBar";
import ClientsView from "./components/ClientsView/ClientsView";
import CreditsView from "./components/CreditsView/CreditsView";
import OrdersView from "./components/OrdersView/OrdersView";
import Splitter from "../../components/Splitter/Splitter";

function AdministrationPage() {
    const views = new Map();
    views.set("Клиенты" , (<ClientsView/>));
    views.set("Кредиты" , (<CreditsView/>));
    views.set("Заявки" , (<OrdersView/>));
    

    const [activeView, setActiveView] = useState(null);

    return (
        <div>
            <SecondaryNavigationBar views={views} setView={setActiveView} activeView={activeView}/>
            <Splitter/>
            {views.get(activeView)}
        </div>
    );
}

export default AdministrationPage;