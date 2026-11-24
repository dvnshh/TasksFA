import { useState } from "react";
import "./Task12.css";

// Basic "Hello World" component
function HelloWorld() {
  return <h1>Hello, World!</h1>;
}

// Component with props and dynamic expressions
function Welcome({ name, course }) {
  const year = new Date().getFullYear();
  const isEven = year % 2 === 0;

  return (
    <div className="card">
      <h2>Welcome, <span className="highlight">{name}</span>!</h2>
      <p>Course: {course.toUpperCase()}</p>
      <p>Current year: {year}</p>
      <p>Is the year even? {isEven ? "Yes" : "No"}</p>
      <p>2 + 3 = {2 + 3}</p>
    </div>
  );
}

// Component with state (dynamic expression)
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="card">
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default function Task12() {
  return (
    <>
      <div className="card"><HelloWorld /></div>
      <Welcome name="Your Name" course="B.Tech CSE" />
      <Counter />
    </>
  );
}
