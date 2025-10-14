import { createContext } from "react"

const ThemeContext=createContext();
const Product = () => {
  return (
    <ThemeContext.Consumer>
      {(theme) => (
        <>
          <h1>Product</h1>
          <button style={{ border: theme === "light" ? "1px solid black" : "1px solid red" }}>
            add to cart
          </button>
        </>
      )}
    </ThemeContext.Consumer>
  );
}



const Categories=()=>{
  return <>
  <Product />
  <h1>Categories</h1>
  </>
}


const Navbar=()=>{
  return <>
  <h1>Navbar</h1>
  </>
}

const Home=()=>{
  const theme="dark";
  return <>
  <Navbar/>
  
  <h1>Home Page</h1>
  <ThemeContext.Provider value={theme}>
    <Categories theme={theme} />
  </ThemeContext.Provider>
  </>

  
}
export default Home;