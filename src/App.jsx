import Card from './components/cards.jsx'
import Navbar from './components/navbar.jsx'

const App = () => {
  return (
    <>
    <Navbar />
    <div className="parent">
        <Card name='Aditya' age={21} img="https://images.unsplash.com/photo-1790619372499-9ba4e6f68e82?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
        <Card name='Prem' age={22} img="https://images.unsplash.com/photo-1789758385758-a18794e41c05?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D" />
        <Card name='Hardik' age={20} img="https://images.unsplash.com/photo-1793486043033-63ed2ab97899?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
    </div>
    </>
  )
}

export default App