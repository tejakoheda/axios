import {Link} from 'react-router-dom'
const NavBar = () => {
  return (
    <ul>
        <Link to="/"><li>home</li></Link>
        <Link to="/about"><li>about</li></Link>
        <Link to="/dash"><li>dashboard</li></Link>

    </ul>


  )
}

export default NavBar