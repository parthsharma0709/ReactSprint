import { RecoilRoot, useRecoilValue } from "recoil";
import { totalNotificationSelector,notifications, } from "./atoms2";

function App(){
    return <div>
        <RecoilRoot>
            <MainApp/>
        </RecoilRoot>
    </div>
}

 function MainApp(){
    const networkCount=useRecoilValue(notifications);
    const totalNotificationCount=useRecoilValue(totalNotificationSelector);

    return <div>
        <button>Home</button>
        <button>My Network ({networkCount.networks >=100 ? "99+":networkCount.networks}) </button>
        <button>Jobs {networkCount.jobs}</button>
        <button>Messaging ({networkCount.messaging})</button>
        <button>Notifications ({networkCount.notifications})</button>
        <button>Me ({totalNotificationCount})</button>
    </div>
 }

export default App;
