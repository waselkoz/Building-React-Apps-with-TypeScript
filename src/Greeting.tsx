import React from 'react';

// Step 1: Define an interface for the props
// This specifies that the 'Greeting' component expects a 'name' prop of type string.
interface GreetingProps {
    name: string;
}

// Step 2: Use React.FC (Functional Component) generic type
// We pass our interface 'GreetingProps' to React.FC so TypeScript knows what props to expect.
const Greeting: React.FC<GreetingProps> = ({ name }) => {
    return <div>Hello, {name}!</div>;
};

export default Greeting;
