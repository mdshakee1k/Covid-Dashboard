import { useState } from 'react';
import type { JSX } from 'react';
import { CounterButton, CounterValue, CounterWrapper } from './styledComponent.ts';

const Counter = (): JSX.Element => {
    const [count, setCount] = useState(0);

    return (
        <CounterWrapper>
            <CounterButton type="button" onClick={() => setCount(value => value - 1)}>
                -
            </CounterButton>
            <CounterValue aria-live="polite">{count}</CounterValue>
            <CounterButton type="button" onClick={() => setCount(value => value + 1)}>
                +
            </CounterButton>
        </CounterWrapper>
    );
};

export default Counter