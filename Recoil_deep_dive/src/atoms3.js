// import { atomFamily } from "recoil";
// import { TODOS } from "./todos";


// export const todosAtomFamily=atomFamily({
//     key:"todosAtomFamily",
//     default:id=>{
//         return TODOS.find(x=> x.id=== id)
//     },
// })

// const todoAtom=atom({
//     key:"todoAtom",
//     default:1
// })

import { atomFamily } from "recoil";
import { TODOS } from "./todos";

export const todosAtomFamily = atomFamily({
    key: "todosAtomFamily",
    default: (id) => {
        const todo = TODOS.find((x) => x.id === id);
        return todo || { title: "Not Found", description: "No description available" }; // Handle missing IDs
    },
});

const todoAtom = atom({
    key: "todoAtom",
    default: 1,
});
