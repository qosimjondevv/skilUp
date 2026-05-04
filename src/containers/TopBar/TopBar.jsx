import siteLogo from "../../assets/images/logo.png";
import { RiRobot2Line } from "react-icons/ri";
import { IoSunnyOutline } from "react-icons/io5";
import { NavLink, useNavigate } from "react-router-dom";
import { navLink } from "@/constants";

export const TopBar = () => {
  const nav = useNavigate();

  return (
    <>
      <header className="border-b bg-red">
        <div className=" container">
          <div className=" flex items-center justify-between py-6">
            <img
              src={siteLogo}
              alt=""
              className="h-10 cursor-pointer"
              onClick={() => nav("/")}
            />

            <div className="flex gap-5">
              {navLink.map((link, i) => (
                <NavLink
                  key={i}
                  to={link.path}
                  end
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-md
                     ${isActive ? " hover:bg-gray-100 hover:text-black" : ""}`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <RiRobot2Line className="text-2xl cursor-pointer transition" />

              <IoSunnyOutline className="text-2xl  cursor-pointer transition" />

              <button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 cursor-pointer">
                Tizimga kirish
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};
