import "./Footer.css";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import YouTubeIcon from "@mui/icons-material/YouTube";
import FacebookIcon from "@mui/icons-material/Facebook";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ComputerIcon from "@mui/icons-material/Computer";
import AttachEmailIcon from "@mui/icons-material/AttachEmail";
import AccessAlarmIcon from "@mui/icons-material/AccessAlarm";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
function Footer() {
  return (
    <>
      <div className="Footer">
        <div className="first">
          <div className="head">
            <img src="logo.png" alt="" />
            <h1>
              <a href="#">Clever Kids School</a>
            </h1>
          </div>
          <ul className="links">
            <li>
              <a href="#">
                <LocationOnIcon className="icon"></LocationOnIcon>
                45 Knowledge Avenue, Green Valley District, Cairo, Egypt
              </a>
            </li>

            <li>
              <a href="#">
                <AttachEmailIcon className="icon"></AttachEmailIcon>
                45.Knowledge.Avenue@gmail.com
              </a>
            </li>
            <li>
              <a href="#">
                <AccessAlarmIcon className="icon"></AccessAlarmIcon>
                Business Hours: From 10:00 To 18:00
              </a>
            </li>

            <li>
              <a href="#">
                <LocalPhoneIcon className="icon"></LocalPhoneIcon>
                <div className="phones">
                  <span>+2011879356862</span>
                  <span>+5017672439562</span>
                </div>
              </a>
            </li>
          </ul>
        </div>
        <div className="second">
          <h3>Important pages</h3>
          <ul className="pages">
            <li>
              <a href="#home">
                {" "}
                <KeyboardDoubleArrowRightIcon className="arr"></KeyboardDoubleArrowRightIcon>
                Home
              </a>
            </li>
            <li>
              <a href="#features">
                <KeyboardDoubleArrowRightIcon className="arr"></KeyboardDoubleArrowRightIcon>
                About
              </a>
            </li>
            <li>
              <a href="#Gallery">
                <KeyboardDoubleArrowRightIcon className="arr"></KeyboardDoubleArrowRightIcon>
                Gallery
              </a>
            </li>
            <li>
              <a href="#contact">
                <KeyboardDoubleArrowRightIcon className="arr"></KeyboardDoubleArrowRightIcon>
                Admission
              </a>
            </li>
            <li>
              <a href="#Plans">
                <KeyboardDoubleArrowRightIcon className="arr"></KeyboardDoubleArrowRightIcon>
                plans
              </a>
            </li>
            <li>
              <a href="#techers">
                <KeyboardDoubleArrowRightIcon className="arr"></KeyboardDoubleArrowRightIcon>
                Techers
              </a>
            </li>
          </ul>
        </div>
        <div className="third">
          <h3>our Location :</h3>
          <img src="map.png" alt="" />
        </div>
        <div className="four">
          <h2>Follow Our Pages on</h2>
          <div className="ContactDiv">
            <YouTubeIcon className="Contact-icon Contact-icon-you"></YouTubeIcon>
            <FacebookIcon className="Contact-icon Contact-icon-fac"></FacebookIcon>
            <WhatsAppIcon className=" Contact-icon Contact-icon-w"></WhatsAppIcon>
          </div>
        </div>
      </div>
      <div className="copy">this site is made by Eng/shaimaa mahmoud</div>
    </>
  );
}

export default Footer;
