import { PlayCircleIcon } from "lucide-react";
import { DefaultButton } from "../DefaultButton";
import { DefaultInput } from "../DefaultInput";
import Cycles from "../Cycles";

function MainForm() {
  return (
    <form action="" className="form">
      <div className="formRow">
        <DefaultInput
          type="text"
          id="input"
          labelText="Qualque coisa"
        ></DefaultInput>
      </div>

      <div className="formRow">
        <p>Lorem ipsum dolor sit amet.</p>
      </div>

      <div className="formRow">
        <Cycles />
      </div>

      <div className="formRow">
        <DefaultButton icon={<PlayCircleIcon />} color="green" />
      </div>
    </form>
  );
}

export default MainForm;
