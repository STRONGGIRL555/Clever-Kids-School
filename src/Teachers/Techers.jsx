import "./Teachers.css";
import { v4 as Id } from "uuid";
import Techer from "./Techer/Techer";

const arr = [
  {
    id: Id(),
    name: "William James",
    sub: "Marketing & Management",
    img: "/techers/team_1.jpg",
  },
  {
    id: Id(),
    name: "William James",
    sub: "Marketing & Management",
    img: "/techers/team_2.jpg",
  },
  {
    id: Id(),
    name: "William James",
    sub: "Marketing & Management",
    img: "/techers/team_3.jpg",
  },
  {
    id: Id(),
    name: "William James",
    sub: "Marketing & Management",
    img: "/techers/team_4.jpg",
  },
];

const ArrList = arr.map((t) => {
  return <Techer key={t.id} teacher={t}></Techer>;
});
function Teachers() {
  return (
    <div className="Teachers" id="techers">
      <div className="container">
        <div className="head">
          <h1>Meet our techers </h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel
            gravida arcu. Vestibulum feugiat, sapien ultrices fermentum congue,
            quam velit venenatis sem
          </p>
        </div>
        <div className="contain">{ArrList}</div>
      </div>
    </div>
  );
}

export default Teachers;
