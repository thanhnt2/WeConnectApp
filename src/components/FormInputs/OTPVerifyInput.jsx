import { MuiOtpInput } from "mui-one-time-password-input";

const OTPVerifyInput = ({ onChange, value }) => {
  return (
    <div>
      <MuiOtpInput length={6} value={value} onChange={onChange} />
    </div>
  );
};
export default OTPVerifyInput;
