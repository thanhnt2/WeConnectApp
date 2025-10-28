import { useForm } from "react-hook-form";

import FormField from "../../components/FormField";
import { Link } from "react-router-dom";
import { Button } from "@mui/material";
import OTPVerifyInput from "../../components/FormInputs/OTPVerifyInput";

const OTPVerifyPage = () => {
  const { control } = useForm();
  return (
    <div>
      <p className="text-center text-2xl font-bold">Two-Step Verification</p>
      <form className="flex flex-col gap-4">
        <FormField
          name="otp"
          label="Type your 6 digit security code"
          control={control}
          Component={OTPVerifyInput}
        />
        <Button type="submit" variant="contained">
          Verify my account
        </Button>
      </form>
      <p className="mt-4">
        Didn't get the code?<Link to="/login">Resend</Link>
      </p>
    </div>
  );
};
export default OTPVerifyPage;
