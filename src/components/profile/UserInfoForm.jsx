import InputField from "../Common/InputField";
import Button from "../Common/Button";
import { useState } from "react";

export default function UserInfoForm({
  email,
  contact,
  onContactChange,
  onSubmit,
}) {
  const [number, setNumber] = useState(contact);

  const handleSubmit = (e) => {
    e.preventDefault();
    onContactChange(number);
    if (onSubmit) onSubmit();
  };

  return (
    <form
      className="bg-white p-6 rounded shadow w-full max-w-md"
      onSubmit={handleSubmit}
    >
      <InputField label="Email" type="email" value={email} disabled />
      <InputField
        label="Contact Number"
        type="tel"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />
      <Button type="submit" className="w-full mt-4">
        OK
      </Button>
    </form>
  );
}
