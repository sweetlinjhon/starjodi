import Nav from './components/Navbar/Nav'
import './App.css'
import { BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from '././Pages/Home'
import Help from './Pages/Help'
import Login from './Pages/Login'

function App() {
  
  return (
    <>
    <BrowserRouter>
      <Nav/>
      
      <Routes>
      <Route path='/' element={<Home/>}/>
        <Route path='/Login' element={<Login/>}/>
      <Route path='/Help' element={<Help/>}/>



      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
