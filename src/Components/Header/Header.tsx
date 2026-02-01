import { Avatar, Indicator } from "@mantine/core";
import {
  IconAnchor,
  IconAsset,
  IconBell,
  IconBoltFilled,
  IconSettings,
} from "@tabler/icons-react";
import React from "react";
import NavLinks from "./NavLinks";
import { useLocation } from "react-router-dom";
import ProfileMenu from "./ProfileMenu";

const Header: React.FC = () => {
  const location=useLocation();

  return location.pathname!="/signup" && location.pathname!="/login"?
    <div className="w-full px-6 text-white h-20 flex justify-between items-center bg-mine-shaft-950 font-['Poppins']">
      <div className="flex gap-1 items-center text-bright-sun-400">
        {/* SHINE WRAPPER HERE */}
        <div className="relative inline-block bolt-wrapper">
          <IconBoltFilled
            className="h-8 w-8 text-bright-sun-400"
            stroke={2.5}
          />
        </div>
        <div className="text-3xl font-semibold">InstaSearch</div>
      </div>
      <NavLinks />
      <div className="flex gap-3 items-center">
        <ProfileMenu/>
        <div className=" bg-mine-shaft-900 p-1.5 rounded-full">
          <IconSettings stroke={1.5} />
        </div>
        <div className=" bg-mine-shaft-900 p-1.5 rounded-full">
          <Indicator color="brightSun.4" offset={6} size={8} processing>
            <IconBell stroke={1.5} />
          </Indicator>
        </div>
      </div>
    </div>:<></>
};

export default Header;
