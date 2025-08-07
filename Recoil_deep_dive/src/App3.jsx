// import { useRecoilValue, RecoilRoot } from "recoil";
// import { todosAtomFamily } from "./atoms3";

// function App() {
//     return (
//         <RecoilRoot>
//             <Todo id={1} />
//             <Todo id={2} />
//         </RecoilRoot>
//     );
// }

// function Todo({ id }) {
//     const currentTodo = useRecoilValue(todosAtomFamily(id));

//     return (
//         <>
//             <div>{currentTodo.title}</div>
//             <div>{currentTodo.description}</div>
//         </>
//     );
// }

// export default App;


import { useRecoilValue, RecoilRoot } from "recoil";
import { todosAtomFamily } from "./atoms3";

function App() {
    return (
        <RecoilRoot>
            <Todo id={1} />
            <Todo id={2} />
        </RecoilRoot>
    );
}

function Todo({ id }) {
    const currentTodo = useRecoilValue(todosAtomFamily(id));

    if (!currentTodo) {
        return <div>Todo not found!</div>;
    }

    return (
        <>
            <div>{currentTodo.title}</div>
            <div>{currentTodo.description}</div>
        </>
    );
}

export default App;
