import "./App.css";
import Button from "./components/Button";
import Heading from "./components/Heading";

function App() {
  return (
    <>
      <Heading text={"Hello Hedding 1"} />
      <Button className={"bg-red-800"} btnTxt={"Send Me"} />
      <Button className={"bg-red-400"} btnTxt={"SignUp"} />
      <Button
        className={"underline border border-amber-200 bg-amber-400"}
        btnTxt={"Login"}
      />
    </>
  );
}

export default App;
