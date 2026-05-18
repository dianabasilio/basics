import React from "react";
import { useRef, useState } from "react";

const MyForm = () => {
  // En JS no definimos el tipo <HTMLInputElement>
  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const [isValid, setIsValid] = useState(false);
  console.log("isValid", isValid);

  const validate = () => {
    // Usamos el encadenamiento opcional igual que en TS
    const name = nameRef.current?.value ?? "";
    const email = emailRef.current?.value ?? "";
    setIsValid(
      name.length >= 3 && email.includes("@") && email.includes(".com"),
    );
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div>
        <label>
          Name <input type="text" ref={nameRef} onChange={validate} />
        </label>
      </div>
      <div>
        <label>
          Email <input type="email" ref={emailRef} onChange={validate} />
        </label>
      </div>
      <button type="submit" disabled={!isValid}>
        Submit
      </button>
      {isValid && <p> Valid form !</p>}
    </form>
  );
};

export default MyForm;
