import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./Components/Home"
import CreateEmployee from "./Components/CreateEmployee"
import UpdateEmployee from "./Components/UpdateEmployee"
import ViewEmployee from "./Components/ViewEmployee"
import PageNotFound from "./Components/PageNotFound"
// import "./style.css"
import "./style1.css"


let router=createBrowserRouter([
  {
    path:"/",
    element:<Home/>
  },
  {
    path:"/CreateEmployee",
    element:<CreateEmployee/>
  },
  {
    path:"/UpdateEmployee/:id",
    element:<UpdateEmployee/>
  },
  {
    path:"/ViewEmployee/:id",
    element:<ViewEmployee/>
  },
  {
    path:"*",
    element:<PageNotFound/>
  }
])
const App = () => {
  return (
  <RouterProvider router={router}/>
  )
}

export default App
