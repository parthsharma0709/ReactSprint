import {atom, selector} from "recoil";
export const counterAtom=atom({
    default:0,
    key:"counter"
})
// deriving a selector from the atom 


export const evenSelector= selector({
    key:"isEvenSelector",
    get: function({get}){
        const CurrentCount=get(counterAtom);
        const isEven=(CurrentCount%2==0);
        return isEven;
    }
})