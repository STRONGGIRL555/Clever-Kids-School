import "./Contact.css";
import Form from "../Form/Form";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AttachEmailIcon from "@mui/icons-material/AttachEmail";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
function Contact() {
  return (
    <div className="Contact" id="contact">
      <h1 className="maintitle mb-12">Admissions Are Open</h1>
      <div className="container">
        <div className="half">
          <div className="info">
            <LocationOnIcon
              className="icon"
              style={{ backgroundColor: "#f1453d" }}
            ></LocationOnIcon>
            <div className="txt">
              <h3>Our Location</h3>
              <p>123 Street, New York, USA</p>
            </div>
          </div>
          {/*  */}
          <div className="info">
            <AttachEmailIcon
              className="icon"
              style={{ backgroundColor: "#007bff" }}
            ></AttachEmailIcon>
            <div className="txt">
              <h3>Our Location</h3>
              <p>123 Street, New York, USA</p>
            </div>
          </div>
          {/*  */}
          <div className="info">
            <LocalPhoneIcon
              className="icon"
              style={{ backgroundColor: "#fd7e14" }}
            ></LocalPhoneIcon>
            <div className="txt">
              <h3>Our Location</h3>
              <p>123 Street, New York, USA</p>
            </div>
          </div>
        </div>
        <Form></Form>
      </div>
    </div>
  );
}

export default Contact;
