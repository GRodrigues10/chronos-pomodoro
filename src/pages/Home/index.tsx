import { CanSoda } from "lucide-react";
import Container from "../../components/Container";
import CountDown from "../../components/CountDown";
import MainForm from "../../components/MainForm";
import type { TaskStateModel } from "../../models/TaskStateModel";
import MainTemplate from "../../templates/MainTemplates";

type HomeProps = {
  state:TaskStateModel,
  setState:React.Dispatch<React.SetStateAction<TaskStateModel>>

}


function Home(props:HomeProps) {
  const {state, setState} = props;


  console.log(props)
  return (
    <MainTemplate>
      <Container>
        <CountDown />
      </Container>

      <Container>
        <MainForm />
      </Container>
    </MainTemplate>
  );
}

export default Home;
