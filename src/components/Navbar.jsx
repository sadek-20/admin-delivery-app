import React from "react";
import SideBar from "./SideBar";
import { assets } from "../assets/assets";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center py-2 px-[4%]">
      <img src={assets.logo} alt="" className="w-[max(10%,80px)]" />
      <img src={assets.profile_image} alt="" className="w-10" />
    </div>
  );
};

export default Navbar;
