import {atom, selector } from "recoil";
import axios from "axios"

// Asynchronous data queries
export const notifications=atom({
    key:"networkAtom",
    default:selector({
        key:"networkAtomSelector",
        get:async ()=>{
            const response=await axios.get("htpps://sum-server.100xdevs.com/notifications");
            return response.data;
        }
    })
})

export const totalNotificationCount=selector({
    key:"totalNotificationSelector",
    get:({get})=>{
        const allNotifications=get(notifications);
        return allNotifications.netwok+allNotifications.jobs+allNotifications.notifications.allNotifications.messaging

    }
})