import React from "react";
import { useRef, useState } from "react";

const MyForm: React.FC<any> = () => {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const [isValid, setIsValid] = useState(false);
  console.log("isValid", isValid);

  const validate = () => {
    const name = nameRef.current?.value ?? "";
    const email = emailRef.current?.value ?? "";
    setIsValid(name.length >= 3 && email.includes("@"));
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
