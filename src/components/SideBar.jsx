import { assets } from "../assets/assets";
import { NavLink } from "react-router-dom";

const getNavLinkClass = ({ isActive }) =>
  `flex items-center gap-3 border border-solid py-3 px-2.5 rounded-sm cursor-pointer ${
    isActive ? "bg-[#fff0ed] border-[#ff6347]" : "border-[#a9a9a9] border-r-0"
  }`;

const SideBar = () => {
  return (
    <div className="w-[18%] min-h-screen border border-solid border-[#a9a9a9] border-t-0 text-[max(1vw,10px)]">
      <div className="pt-12 pl-[20%] flex flex-col gap-5">
        <NavLink to="/add" className={getNavLinkClass}>
          <img
            src={assets.add_icon}
            alt="Add icon"
            className="w-5 h-5 bg-transparent"
          />
          <p className="hidden sm:block bg-transparent">Add items</p>
        </NavLink>
        <NavLink to="/list" className={getNavLinkClass}>
          <img
            src={assets.order_icon}
            alt="List icon"
            className="w-5 h-5 bg-transparent"
          />
          <p className="hidden sm:block bg-transparent">List items</p>
        </NavLink>
        <NavLink to="/orders" className={getNavLinkClass}>
          <img
            src={assets.order_icon}
            alt="Orders icon"
            className="w-5 h-5 bg-transparent"
          />
          <p className="hidden sm:block bg-transparent">Orders</p>
        </NavLink>
      </div>
    </div>
  );
};

export default SideBar;
