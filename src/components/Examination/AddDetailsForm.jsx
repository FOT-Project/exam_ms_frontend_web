import InputField from "../Common/InputField";
import Button from "../Common/Button";
import React from "react";

export default function AddDetailsForm({ fields, onSubmit }) {
  const [details, setDetails] = React.useState({});

  const handleChange = (field, value) => {
    setDetails((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(details);
  };

  return (
    <form className="add-details-form" onSubmit={handleSubmit}>
      {fields.map((f) => (
        <InputField
          key={f.name}
          label={f.label}
          type={f.type}
          value={details[f.name] || ""}
          onChange={(e) => handleChange(f.name, e.target.value)}
        />
      ))}
      <Button type="submit">Add Details</Button>
    </form>
  );
}
