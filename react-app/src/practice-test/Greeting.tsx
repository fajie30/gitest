import { useState, useRef } from "react";
export default function Greeting() {
  const [greeting, setGreeting] = useState<string>("");

  const nameInput = useRef<HTMLInputElement>(null);
  const greet = () => {
    const name = nameInput.current;
    if (!name?.value) {
      setGreeting("Please type a name");
      return;
    }
    setGreeting(`Hello, ${name.value}!`);
  };

  const clearDisplay = () => {
    setGreeting("");
    if (nameInput.current) {
      nameInput.current.value = "";
    }
  };
  return (
    <>
      <input type="text" placeholder="Your name" ref={nameInput} />
      <button onClick={greet}>Greet</button>
      <button onClick={clearDisplay}>Clear</button>

      <p>{greeting}</p>
    </>
  );
}
