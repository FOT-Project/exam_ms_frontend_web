import InputField from "../Common/InputField";
import Button from "../Common/Button";
import React from "react";

export default function AddRequestForm({ onSubmit }) {
  const [request, setRequest] = React.useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(request);
  };

  return (
    <form className="add-request-form" onSubmit={handleSubmit}>
      <InputField
        label="Request Details"
        type="text"
        value={request}
        onChange={(e) => setRequest(e.target.value)}
      />
      <Button type="submit">Add Request</Button>
    </form>
  );
}
