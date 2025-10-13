import ComponentB from './componentB'
import React from 'react'
export const userContext = React.createContext()
const App = () => {
  return (
    <div>
      <center>
        <userContext.Provider value={'Teja'}>
          <ComponentB />
        </userContext.Provider>
      </center>
    </div>
  )
}

export default App