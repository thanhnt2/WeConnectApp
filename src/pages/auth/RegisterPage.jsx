import { useForm } from "react-hook-form";
import TextInput from "../../components/FormInputs/TextInput";
import FormField from "../../components/FormField";
import { Link } from "react-router-dom";
import { Button } from "@mui/material";

const RegisterPage = () => {
  const { control } = useForm();
  return (
    <div>
      <p className="text-center text-2xl font-bold">Register</p>
      <form className="flex flex-col gap-4">
        <FormField
          name="fullname"
          label="Full Name"
          control={control}
          Component={TextInput}
        />
        <FormField
          name="email"
          label="Email"
          control={control}
          Component={TextInput}
        />
        <FormField
          name="password"
          label="Password"
          control={control}
          type="password"
          Component={TextInput}
        />
        <Button type="submit" variant="contained">
          Sign Up
        </Button>
      </form>
      <p className="mt-4">
        Already have an account? <Link to="/login">Sign in instead</Link>
      </p>
    </div>
  );
};
export default RegisterPage;
