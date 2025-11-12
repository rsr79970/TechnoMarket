import { Link } from 'react-router-dom'
import "./Header.css"

function Header() {
  return (
    <header className='head'>
      <ul className="nav">
        <li className="nav_li">
          <Link to="/product">Продукты</Link>
        </li>
        <li className="nav_li">
          <Link to="/contact">Kонтакты</Link>
        </li>
      </ul>
    </header>
  )
}

export default Header