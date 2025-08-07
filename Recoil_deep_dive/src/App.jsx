import {RecoilRoot,useRecoilValue, useSetRecoilState,} from "recoil"
import { jobsAtom, messagingAtom, networkAtom, notificationsAtom,  totalNotificationSelector } from "./atoms";

function App(){

  return <div>
   <RecoilRoot>
   <NavBar/>
   </RecoilRoot>
  </div>
;
}

 function NavBar(){
  const networkCount=useRecoilValue(networkAtom);
  const NotificationCount=useRecoilValue(notificationsAtom);
  const messageCount=useRecoilValue(messagingAtom);
  const jobsCount=useRecoilValue(jobsAtom);
  const totalNotificationCount = useRecoilValue(totalNotificationSelector);
  

  return <div>
    <button>Home</button>
    <button>My Network ({networkCount})</button>
    <button>Jobs ( {jobsCount >=100? "99+":jobsCount})</button>
    <button>Messages ( {messageCount >=100? "99+":messageCount})</button>
    <button>Notifications ({NotificationCount >=100 ? "99+":NotificationCount})</button>
    <button>Me ({totalNotificationCount})</button>
   <ButtonUpdater/>
  </div>
 }

  function ButtonUpdater(){
    const setMessageCount=useSetRecoilState(messagingAtom);
    return <div>
       <button onClick={()=> {setMessageCount(c=>c+1)}}>Message Updater</button>
    </div>
  }

export default  App;
