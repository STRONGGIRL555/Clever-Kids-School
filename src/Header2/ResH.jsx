import React from "react";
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
import IconButton from "@mui/material/IconButton";
import MenuOpenSharpIcon from "@mui/icons-material/MenuOpenSharp";
import { useState } from "react";
import { useContext } from "react";
import { OpenContext } from "../Contexts/OpenContext";
function ResH() {
  const { Open, SetOpen } = useContext(OpenContext);
  return (
    Open && (
      <>
        {" "}
        <ul
          className="w-[90%] top-16
 absolute left-[5%] lg:hidden bg-[#134d9f] rounded-3xl m-auto pb-3.5"
        >
          <li
            className="w-full"
            onClick={() => {
              SetOpen(false);
            }}
          >
            <a
              href="#home"
              className="flex w-full justify-center text-center items-center pl-2.5  gap-1.5 h-12  text-white capitalize"
            >
              Home
            </a>
          </li>

          <li
            className="w-full"
            onClick={() => {
              SetOpen(false);
            }}
          >
            <a
              href="#Gallery"
              className="flex w-full justify-center text-center items-center pl-2.5 gap-1.5 h-12 text-white capitalize"
            >
              Gallery
            </a>
          </li>
          <li
            className="w-full"
            onClick={() => {
              SetOpen(false);
            }}
          >
            <a
              href="#features"
              className="flex justify-center w-full text-center items-center pl-2.5 gap-1.5 h-12 text-white capitalize"
            >
              About Us
            </a>
          </li>
          <li
            className="w-full"
            onClick={() => {
              SetOpen(false);
            }}
          >
            <a
              href="#contact"
              className="flex w-full justify-center text-center items-center pl-2.5 gap-1.5 h-12 text-white capitalize"
            >
              Contact Us
            </a>
          </li>
          <li
            className="w-full"
            onClick={() => {
              SetOpen(false);
            }}
          >
            <a
              href="#News"
              className="flex w-full justify-center text-center items-center pl-2.5  gap-1.5 h-12  text-white capitalize"
            >
              News
            </a>
          </li>
          <li
            className="w-full"
            onClick={() => {
              SetOpen(false);
            }}
          >
            <a
              href="#Plans"
              className="flex text-center justify-center w-full items-center pl-2.5 gap-1.5  h-12 text-white capitalize"
            >
              Plans
            </a>
          </li>
        </ul>
      </>
    )
  );
}

export default ResH;
