import {
  Anchor,
  Button,
  Checkbox,
  Group,
  PasswordInput,
  Radio,
  rem,
  TextInput,
} from "@mantine/core";
import { IconAt, IconCheck, IconLock, IconX } from "@tabler/icons-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../Services/UserService";
import { signupValidation } from "../../Services/FormValidation";
import { notifications } from "@mantine/notifications";

const form = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  accountType: "APPLICANT",
};

const SignUp = () => {
  const [data, setData] = useState<{ [key: string]: string }>(form);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>(form);
  const navigate = useNavigate();
  
  const handleChange = (event: any) => {
    if (typeof event == "string") {
      setData({ ...data, accountType: event });
      return;
    }

    let name = event.target.name, value = event.target.value;

    setData({ ...data, [name]: value });

    // Validate the current field
    let error = "";
    if (name === "confirmPassword") {
      if (value.length === 0) {
        error = "Please confirm your password.";
      } else if (value !== data.password) {
        error = "Passwords do not match.";
      }
    } else {
      error = signupValidation(name, value);
    }

    // If password changed and confirmPassword exists, revalidate confirmPassword
    if (name === "password" && data.confirmPassword !== "") {
      let confirmError = "";
      if (data.confirmPassword !== value) {
        confirmError = "Passwords do not match.";
      }
      setFormErrors({
        ...formErrors,
        [name]: error,
        confirmPassword: confirmError,
      });
    } else {
      setFormErrors({
        ...formErrors,
        [name]: error,
      });
    }
  };

  const handleSubmit = () => {
    let valid = true;
    let newFormError: { [key: string]: string } = {};

    for (let key in data) {
      if (key === "accountType") continue;

      if (key === "confirmPassword") {
        if (data[key].length === 0) {
          newFormError[key] = "Please confirm your password.";
          valid = false;
        } else if (data[key] !== data["password"]) {
          newFormError[key] = "Passwords do not match.";
          valid = false;
        }
      } else {
        newFormError[key] = signupValidation(key, data[key]);
        if (newFormError[key]) valid = false;
      }
    }

    setFormErrors(newFormError);
    if (valid) {
      const { confirmPassword, ...userData } = data;
      registerUser(userData).then((res) => {
          console.log(res);
          setData(form);
          notifications.show({
            title: "Registration Successful",
            message: "Redirecting to login page...",
            withCloseButton: true,
            icon: <IconCheck style={{ width: "90%", height: "90%" }} />,
            color: "teal",
            withBorder: true,
            className: "!border-green-500",
          });
          setTimeout(() => {
            navigate("/login");
          }, 4000);
        })
        .catch((err) => {
          console.log(err);
          notifications.show({
            title: "Registration Failed",
            message: err.response.data.errorMessage,
            withCloseButton: true,
            icon: <IconX style={{ width: "90%", height: "90%" }} />,
            color: "red",
            withBorder: true,
            className: "!border-red-500",
          });
        });
    }
  };

  return (
    <div className="w-1/2 px-20 flex flex-col justify-center gap-3">
      <div className="text-2xl font-semibold">Create Account</div>
      <TextInput
        value={data.name}
        error={formErrors.name}
        name="name"
        onChange={handleChange}
        withAsterisk
        label="Full Name"
        placeholder="Your Name"
      />
      <TextInput
        value={data.email}
        error={formErrors.email}
        name="email"
        onChange={handleChange}
        withAsterisk
        leftSection={<IconAt style={{ width: rem(16), height: rem(16) }} />}
        label="Email"
        placeholder="Your email"
      />
      <PasswordInput
        value={data.password}
        error={formErrors.password}
        name="password"
        onChange={handleChange}
        withAsterisk
        leftSection={<IconLock size={16} />}
        label="Password"
        placeholder="Password"
      />
      <PasswordInput
        onChange={handleChange}
        error={formErrors.confirmPassword}
        name="confirmPassword"
        value={data.confirmPassword}
        withAsterisk
        leftSection={<IconLock size={16} />}
        label="Confirm Password"
        placeholder="Confirm Password"
      />
      <Radio.Group
        value={data.accountType}
        name="accountType"
        onChange={handleChange}
        label="You are?"
        withAsterisk
      >
        <Group mt="xs">
          <Radio
            className="px-6 py-4 border hover:bg-mine-shaft-900 has-[:checked]:bg-bright-sun-400/5 has-[:checked]:border-bright-sun-400 border-mine-shaft-800 rounded-lg"
            autoContrast
            value="APPLICANT"
            label="Applicant"
          />
          <Radio
            className="px-6 py-4 border hover:bg-mine-shaft-900 has-[:checked]:bg-bright-sun-400/5 has-[:checked]:border-bright-sun-400 border-mine-shaft-800 rounded-lg"
            autoContrast
            value="EMPLOYER"
            label="Employer"
          />
        </Group>
      </Radio.Group>
      <Checkbox
        autoContrast
        label={
          <>
            I accept <Anchor>terms & conditions</Anchor>
          </>
        }
      />
      <Button onClick={handleSubmit} autoContrast variant="filled">
        Sign Up
      </Button>
      <div className="mx-auto">
        Have an account?{" "}
        <span onClick={()=>{navigate("/login");setFormErrors(form); setData(form)}} className="text-bright-sun-400 hover:underline cursor-pointer">
          Login
        </span>
      </div>
    </div>
  );
};
export default SignUp;
