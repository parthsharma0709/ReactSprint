import { useContext, createContext, useState } from "react";

const CountContext = createContext();

function CounterProvider({ children }) {
    const [count, setCount] = useState(0);

    return (
        <CountContext.Provider value={{ count, setCount }}>
            {children}
        </CountContext.Provider>
    );
}

function App() {
    return (
        <CounterProvider>
            <Counter />
            <Increase />
            <Decrease />
        </CounterProvider>
    );
}

function Counter() {
    const { count } = useContext(CountContext);
    return <div>{count}</div>;
}

function Increase() {
    const { setCount } = useContext(CountContext);

    function plus() {
        setCount(c => c + 1);
    }

    return (
        <div>
            <button onClick={plus}>Increase</button>
        </div>
    );
}

function Decrease() {
    const { setCount } = useContext(CountContext);

    function minus() {
        setCount(c => c - 1);
    }

    return (
        <div>
            <button onClick={minus}>Decrease</button>
        </div>
    );
}

export default App;
