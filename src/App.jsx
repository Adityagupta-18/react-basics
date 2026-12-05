import card from './components/cards.jsx'
import Navbar from './components/navbar.jsx'

const App = () => {
  return (
    <>
    <Navbar />
    <div>{card()}
      {card()}
    </div>
    </>
  )
}

export default App