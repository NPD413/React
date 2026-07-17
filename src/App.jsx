import React, { useState } from "react";
import Header from "./components/Header";

const App = () => {
  const [user, setUser] = useState("");

  return (
    <>
      <input
        type="text"
        value={user}
        onChange={(e) => {
          setUser(e.target.value);
        }}
      />

      <Header user={user} age={20} />
    </>
  );
};

export default App;