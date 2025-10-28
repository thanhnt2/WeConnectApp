import { TextField } from "@mui/material";

const TextInput = ({ onChange, value, name, type = "text" }) => {
  return (
    <TextField
    fullWidth
      slotProps={{
        input: { className: "h-10 px-3 py-2" },
        htmlInput: { className: "!p-0" },
      }}
      onChange={onChange}
      name={name}
      value={value}
      type={type}
    />
  );
};
export default TextInput;
