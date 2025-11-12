import "./Steps.css";
import StepBox from "../StepBox/StepBox";
import Txt from "../Txt/Txt";
import SchoolIcon from "@mui/icons-material/School";
import PersonIcon from "@mui/icons-material/Person";
import FavoriteIcon from "@mui/icons-material/Favorite";

function Steps() {
  let p = `Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem assumenda
      quam minima fugiat ratione alias odit nesciunt ea laudantium inventore.
      Lorem ipsum dolor sit amet consectetur adipisicing.`,
    h = `Simple 3 way to start learning`;

  const arr = [
    {
      id: 1,
      h: "Apply to use",
      body: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      icon: SchoolIcon,
    },
    {
      id: 2,
      h: "get enrolled",
      body: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      icon: PersonIcon,
    },
    {
      id: 3,
      h: "start learning",
      body: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      icon: FavoriteIcon,
    },
  ];
  const ArrList = arr.map((box) => {
    return <StepBox key={box.id} box={box}></StepBox>;
  });
  return (
    <div className="Steps">
      <Txt p={p} h={h} />
      <div className="boxs">{ArrList}</div>
    </div>
  );
}

export default Steps;
