import "./HomePage.css";
import React, { useState, useEffect } from "react";
import Moving from "../Moving/Moving";
import Btn from "../Btn/Btn";
import KeyboardDoubleArrowUpIcon from "@mui/icons-material/KeyboardDoubleArrowUp";
import IconButton from "@mui/material/IconButton";

function HomePage() {
  const [showUp, setShowUp] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 100) {
        setShowUp(true);
      } else {
        setShowUp(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // تنظيف عند إزالة الكومبوننت
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="Parent" id="home">
      <Moving />
      <div className="content">
        <h1 className="mb-1.5">your kids future is starting here</h1>
        <Btn title="Join Now" w="200px" c="var(--main-clr)" url="#contact" />
      </div>

      {showUp && (
        <IconButton
          className="bg-white  "
          onClick={() =>
            window.scrollTo({
              left: 0,
              top: 0,
              behavior: "smooth",
            })
          }
        >
          <KeyboardDoubleArrowUpIcon className="text-blue-600 MYUp" />
        </IconButton>
      )}
    </div>
  );
}

export default HomePage;
