import React, { Component } from 'react';

// Step 1: Define an interface for the component's State
// This tells TypeScript that our state will have a 'count' property which is a number.
interface CounterState {
    count: number;
}

// Step 2: Define an interface for Props (if any)
// Since this component doesn't take any props, we can use an empty interface or just Record<string, never>.
// For clarity, we'll define a specific interface even if empty.
interface CounterProps { }

// Step 3: Pass Props and State interfaces to the Component generic
// Component<Props, State>
class Counter extends Component<CounterProps, CounterState> {
    // Step 4: Type the state explicity or let TS infer it from the initial value + interface
    state: CounterState = {
        count: 0
    };

    // Step 5: Type the increment method
    increment = (): void => {
        this.setState((prevState) => ({
            count: prevState.count + 1
        }));
    };

    render() {
        return (
            <div>
                <p>Count: {this.state.count}</p>
                <button onClick={this.increment}>Increment</button>
            </div>
        );
    }
}

export default Counter;
