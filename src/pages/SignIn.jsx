import Input from "../components/Input/Input";
import Button from "../components/Button/Button";
import { useForm } from "react-hook-form";
import "./SignIn.css";

export default function SignIn() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div>
      <form className="sign-in" onSubmit={handleSubmit(onSubmit)}>
        <h2>Sign In</h2>
        <Input
          type="email"
          id="email"
          placeholder="Email Address"
          register={register("email", { required: "This field is required" })}
        />
        {errors.email && (
          <p style={{ marginTop: "5px", color: "red", marginRight: "285px" }}>
            {errors.email.message}
          </p>
        )}

        <Input
          type="password"
          id="password"
          placeholder="Password"
          register={register("password", {
            required: "This field is required",
          })}
        />
        {errors.password && (
          <p style={{ marginTop: "5px", color: "red", marginRight: "285px" }}>
            {errors.password.message}
          </p>
        )}

        <Button
          text="Sign In"
          type="submit"
          style={{
            width: "120px",
            height: "43px",
            backgroundColor: "#61BB61",
            color: "#ffffff",
            fontSize: "18px",
            marginTop: "16px",
            marginLeft: "360px",
          }}
        />
      </form>
    </div>
  );
}
