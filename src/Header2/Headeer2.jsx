import "./Header2.css";
import HomeFilledIcon from "@mui/icons-material/HomeFilled";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import SwipeRightIcon from "@mui/icons-material/SwipeRight";
import PsychologyAltIcon from "@mui/icons-material/PsychologyAlt";
import CallIcon from "@mui/icons-material/Call";
import ComputerIcon from "@mui/icons-material/Computer";
import AddAPhotoIcon from "@mui/icons-material/AddAPhoto";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";
import ListSharpIcon from "@mui/icons-material/ListSharp";
import TipsAndUpdatesIcon from "@mui/icons-material/TipsAndUpdates";
import IconButton from "@mui/material/IconButton";
import MenuOpenSharpIcon from "@mui/icons-material/MenuOpenSharp";
import ClearIcon from "@mui/icons-material/Clear";
import { useState } from "react";
import EditCalendarIcon from "@mui/icons-material/EditCalendar";
import ResH from "./ResH";

import { useContext } from "react";
import { OpenContext } from "../Contexts/OpenContext";
function Header2() {
  const { Open, SetOpen } = useContext(OpenContext);
  return (
    <div className="header2">
      <div
        className="lg:hidden flex items-center w-2xl text-white text-7xl cursor-pointer "
        onClick={() => {
          SetOpen(!Open);
        }}
      >
        {Open ? (
          <ClearIcon sx={{ fontSize: "37px", transition: "1s" }}></ClearIcon>
        ) : (
          <MenuOpenSharpIcon
            sx={{ fontSize: "37px", transition: "1s" }}
          ></MenuOpenSharpIcon>
        )}
      </div>
      <ul className=" hidden lg:flex gap-3.5">
        <li>
          <a
            href="#home"
            className="flex items-center gap-[3px] h-[60px] text-white capitalize px-2"
          >
            <HomeFilledIcon></HomeFilledIcon>Home
          </a>
        </li>

        <li>
          <a
            href="#Gallery"
            className="flex items-center gap-[3px] h-[60px] text-white capitalize px-2"
          >
            <AddAPhotoIcon></AddAPhotoIcon>Gallery
          </a>
        </li>
        <li>
          <a
            href="#features"
            className="flex items-center gap-[3px] h-[60px] text-white capitalize px-2"
          >
            <TipsAndUpdatesIcon></TipsAndUpdatesIcon>About Us
          </a>
        </li>
        <li>
          <a
            href="#contact"
            className="flex items-center gap-[3px] h-[60px] text-white capitalize px-2"
          >
            <CallIcon></CallIcon>Contact Us
          </a>
        </li>
        <li>
          <a
            href="#News"
            className="flex items-center gap-[3px] h-[60px] text-white capitalize px-2"
          >
            <EditCalendarIcon></EditCalendarIcon>News
          </a>
        </li>
        <li>
          <a
            href="#Plans"
            className="flex items-center gap-[3px] h-[60px] text-white capitalize px-2"
          >
            <ShoppingCartCheckoutIcon /> Plans
          </a>
        </li>
      </ul>
      <ResH></ResH>
    </div>
  );
}

export default Header2;
