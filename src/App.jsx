import { useContext } from "react"
import ChatSection from "./components/chatSection/chatSection"
import Seperation from "./components/Seperation/Seperation"
import Sidebar from "./components/Sidebar/Sidebar"
import { dataContext } from "./context/UserContext"

function App() {
  return (
    <>
      <Sidebar />
      <Seperation />
      <ChatSection /> 
    </>
  )
}

export default App
