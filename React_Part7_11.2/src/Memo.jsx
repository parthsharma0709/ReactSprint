// whenever a components re-render all of it's children components re-render so in case where we r defining count and set count in counter component and all  it's children liek count , inrease and decrese were re-rendering.

import { useEffect, useState, memo } from "react";

function App() {
    return (
        <div>
            <Counter />
        </div>
    );
}

function Counter() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount((c) => c + 1);
        }, 3000);

        return () => clearInterval(interval); // Cleanup to prevent memory leaks
    }, []);

    return (
        <div>
            <CurrentCount count={count} />
            <Increase />
            <Decrease />
        </div>
    );
}

// eslint-disable-next-line react/display-name
const CurrentCount = memo(function ({ count }) {
    return <div>Current Count: {count}</div>;
}); // even this is memoized but we r passing count as a prop it will re-render

// eslint-disable-next-line react/display-name
const Increase = memo(function () {
    return (
        <div>
            <button>Increase</button>
        </div>
    );
});

// eslint-disable-next-line react/display-name
const Decrease = memo(function () {
    return (
        <div>
            <button>Decrease</button>
        </div>
    );
});

export default App;


// so here we can see that CurrentCounter and Increase and Decrease component is not even using the count variable but still they r re-rendering
//  becoz they r the children of Counter component so basically react is not smart enough that only things which r changing should re render
//  we have to tell explitly to the react that u should only render the components where state is changing we will do it by using memo in case 
// if we r using useState

// React says that anytime a component re-renders all it's children also re-renders
// But if u wrap a component inside a memo only if the props/state in that child has changed only then will it re-renders