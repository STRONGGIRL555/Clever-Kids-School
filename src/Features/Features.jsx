import "./Features.css";
import RedeemIcon from "@mui/icons-material/Redeem";
import SchoolIcon from "@mui/icons-material/School";
import BiotechIcon from "@mui/icons-material/Biotech";
import DirectionsBusFilledSharpIcon from "@mui/icons-material/DirectionsBusFilledSharp";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import AutoStoriesSharpIcon from "@mui/icons-material/AutoStoriesSharp";
import Feature from "./Feature/Feature";
const arr = [
  {
    id: 1,
    h: "Apply to use",
    body: "Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: SchoolIcon,
    clr: "#5d50c6",
  },
  {
    id: 2,
    h: "get enrolled",
    body: "Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: BiotechIcon,
    clr: "#1eaaf1",
  },
  {
    id: 3,
    h: "start learning",
    body: "Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: AutoStoriesSharpIcon,
    clr: "#f1453d",
  },
  {
    id: 4,
    h: "start learning",
    body: "Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: DirectionsBusFilledSharpIcon,
    clr: "#8cc152",
  },
];
const ArrList = arr.map((box) => {
  return <Feature key={box.id} box={box}></Feature>;
});
function Features() {
  return (
    <div className="Features" id="features">
      {ArrList}
    </div>
  );
}

export default Features;
