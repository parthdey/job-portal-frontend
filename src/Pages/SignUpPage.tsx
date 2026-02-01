import { IconArrowNarrowLeft, IconBoltFilled } from "@tabler/icons-react";
import PostJob from "../Components/PostJob/PostJob";
import SignUp from "../Components/SignUpLogin/SignUp";
import Login from "../Components/SignUpLogin/Login";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@mantine/core";

const SignUpPage = () => {
  const location = useLocation();
  const nagivate = useNavigate();

  return (
    <div className={`w-[100vw] h-[100vh] overflow-hidden`}>
      <Button
        my="md"
        className="!absolute left-5 z-10 "
        onClick={() => nagivate("/")}
        leftSection={<IconArrowNarrowLeft size={20} />}
        color="brightSun.4"
        variant="light"
      >
        Home
      </Button>
      <div
        className={`w-[100vw] h-[100vh] transition-all ease-in-out duration-1000 flex [&>*]:flex-shrink-0 ${
          location.pathname == "/signup" ? "-translate-x-1/2" : "translate-x-0"
        }`}
      >
        <Login />
        <div
          className={`w-1/2 h-full transition-all duration-1000 ease-in-out ${
            location.pathname == "/signup"
              ? "rounded-r-[200px]"
              : "rounded-l-[200px]"
          }  bg-mine-shaft-900 flex items-center gap-5 justify-center flex-col`}
        >
          <div className="flex gap-1 items-center text-bright-sun-400">
            <IconBoltFilled
              className="h-16 w-16 text-bright-sun-400"
              stroke={2.5}
            />
            <div className="text-6xl font-semibold">InstaSearch</div>
          </div>
          <div className="text-2xl text-mine-shaft-200 font-semibold">
            Find the made for you
          </div>
        </div>
        <SignUp />
      </div>
    </div>
  );
};
export default SignUpPage;
