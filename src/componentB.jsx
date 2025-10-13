import { userContext } from "./App";
const ComponentB = () => {
  return (
    <div>
        <userContext.Consumer>
            {(value)=><h1>Hello {value}</h1>}
        </userContext.Consumer>
    </div>
  )
}
export default ComponentB