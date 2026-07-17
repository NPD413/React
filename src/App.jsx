import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });

  return (
    <>
      <input
        placeholder="Name"
        value={formData.name}
        onChange={(e) =>
          setFormData({
            ...formData,
            name: e.target.value,
          })
        }
      />

      <input
        placeholder="Email"
        value={formData.email}
        onChange={(e) =>
          setFormData({
            ...formData,
            email: e.target.value,
          })
        }
      />

      <input
        placeholder="Age"
        value={formData.age}
        onChange={(e) =>
          setFormData({
            ...formData,
            age: e.target.value,
          })
        }
      />

      <h2>{formData.name}</h2>
      <h2>{formData.email}</h2>
      <h2>{formData.age}</h2>
    </>
  );
}

export default App;
