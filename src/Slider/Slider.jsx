import React from "react";
import AwesomeSlider from "react-awesome-slider";
import withAutoplay from "react-awesome-slider/dist/autoplay";
import "react-awesome-slider/dist/styles.css";
import "./Slider.css";

const AutoplaySlider = withAutoplay(AwesomeSlider);

function Slider() {
  return (
    <AutoplaySlider
      play={true}
      cancelOnInteraction={false}
      interval={1155700}
      bullets={true}
      buttons={true} // ✅ دي اللي بتظهر الأسهم
      style={{ height: "clac(100vh - 40px)" }}
      className="slider"
    >
      <div data-src="/index/p1.jpg" className="img" />
      <div data-src="/index/p2.jpg" className="img" />
      <div data-src="/index/p3.jpg" className="img" />
    </AutoplaySlider>
  );
}

export default Slider;
