import "./Form.css";
import TextField from "@mui/material/TextField";
import EmailIcon from "@mui/icons-material/Email";
import MessageIcon from "@mui/icons-material/Message";
import PersonIcon from "@mui/icons-material/Person";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import Btn from "../Btn/Btn";
function Form() {
  return (
    <div className="Form">
      <form action="#">
        <div className="fields">
          <div>
            <input type="text" name="fn" id="fn" placeholder="First Name" />
            <PersonIcon className="icon"></PersonIcon>
          </div>

          <div>
            <input type="text" name="sn" id="sn" placeholder="Second Name" />
            <PersonIcon className="icon"></PersonIcon>
          </div>
          <div>
            <input type="text" name="ph" id="ph" placeholder="phone" />
            <LocalPhoneIcon className="icon"></LocalPhoneIcon>
          </div>

          <div>
            <input type="text" name="em" id="em" placeholder="email" />
            <EmailIcon className="icon"></EmailIcon>
          </div>
        </div>
        <div className="msg">
          <textarea name="txt" id="txt" placeholder="Leave Your Msg"></textarea>
          <MessageIcon className="icon"></MessageIcon>
        </div>
        <Btn title="Submit" w="200px" id="Submit" url="#home"></Btn>
      </form>
    </div>
  );
}

export default Form;
