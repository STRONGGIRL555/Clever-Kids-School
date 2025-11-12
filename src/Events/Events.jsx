import "./Events.css";
import FavoriteIcon from "@mui/icons-material/Favorite";
import DateRangeIcon from "@mui/icons-material/DateRange";
export default function Events() {
  return (
    <>
      <div className="events" id="News">
        <h1 className="maintitle">News</h1>
        <div className="container">
          <div className="event">
            <div className="date">
              <span>01</span>
              <DateRangeIcon
                className="text-center text-white "
                style={{ fontSize: "50px" }}
              ></DateRangeIcon>
            </div>
            <img src="events/3.jpg" alt="" />
            <div className="des">
              <h3>Introduction to webdesign</h3>
              <p>Sunday, September 26th at 7:00 pm</p>
              <p>
                Lorem ipsum dolor sit amet, consectetur elit, sed do eiusmod
                tempor ut labore et dolore magna aliqua. Ut enim ad minim
                veniam, quis nostrud exercitation ullamco laboris nisi ut
                aliquip ex ea commodo consequat
              </p>
            </div>
          </div>
          <div className="event">
            <div className="date">
              <span>02</span>
              <DateRangeIcon
                className="text-center text-white "
                style={{ fontSize: "50px" }}
              ></DateRangeIcon>{" "}
            </div>
            <img src="events/2.jpg" alt="" />
            <div className="des">
              <h3>Introduction to webdesign</h3>
              <p>Sunday, September 26th at 7:00 pm</p>
              <p>
                Lorem ipsum dolor sit amet, consectetur elit, sed do eiusmod
                tempor ut labore et dolore magna aliqua. Ut enim ad minim
                veniam, quis nostrud exercitation ullamco laboris nisi ut
                aliquip ex ea commodo consequat
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
