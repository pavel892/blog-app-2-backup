import Input from "../components/Input/Input";
import Button from "../components/Button/Button";
import { useForm } from "react-hook-form";
import "./Profile.css";

export default function Profile() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <>
      <div className="profile-banner">
        <img src="../../public/profile.png" alt="profile" />
        <p style={{ fontSize: "32px", color: "#ffffff", marginTop: "10px" }}>
          username
        </p>
        <Button
          text="Text"
          icon={true}
          style={{
            width: "120px",
            height: "44px",
            fontSize: "18px",
            margin: "20.5px auto 0 auto",
            backgroundColor: "#333333",
          }}
        />
      </div>

      <form className="profile" onSubmit={handleSubmit(onSubmit)}>
        <h2>Your Settings</h2>
        <Input
          type="text"
          id="username"
          placeholder="Username"
          register={register("username", {
            required: "This field is required",
            minLength: {
              value: 3,
              message: "Minimum 3 characters required",
            },
            maxLength: {
              value: 20,
              message: "Maximum 20 characters allowed",
            },
          })}
        />
        {errors.username && (
          <p style={{ marginTop: "5px", color: "red", marginRight: "285px" }}>
            {errors.username.message}
          </p>
        )}

        <Input
          type="email"
          id="email"
          placeholder="Email address"
          register={register("email", {
            required: "This field is required",
          })}
        />

        {errors.email && (
          <p style={{ marginTop: "5px", color: "red", marginRight: "285px" }}>
            {errors.email.message}
          </p>
        )}
        <textarea placeholder="Input your comment"></textarea>
        <Input
          type="text"
          id="avatar-img"
          placeholder="Avatar image (URL)"
          register={register("avatarImg", {
            pattern: {
              value: /^(ftp|http|https):\/\/[^ "]+$/,
              message: "Invalid URL",
            },
          })}
        />

        {errors.avatarImg && (
          <p style={{ marginTop: "5px", color: "red", marginRight: "340px" }}>
            {errors.avatarImg.message}
          </p>
        )}

        <Button
          text="Update Settings"
          type="submit"
          style={{
            width: "144px",
            height: "43px",
            backgroundColor: "#61BB61",
            color: "#ffffff",
            fontSize: "18px",
            marginTop: "16px",
            marginLeft: "336px",
          }}
        />

        <Button
          text="Or click here to logout"
          style={{
            width: "150px",
            height: "32px",
            backgroundColor: "#ffffff",
            color: "#BB6161",
            fontSize: "12.8px",
            marginTop: "16px",
            border: "1px solid #BB6161",
            marginRight: "330px",
          }}
        />
      </form>
    </>
  );
}
