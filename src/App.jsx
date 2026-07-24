import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import ContactForm from './Components/ContactForm'
import ContactList from './Components/ContactList'


function App() {
 
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ContactForm/>}></Route>
          <Route path="/ContactList" element={<ContactList/>}></Route>
        </Routes>
      </BrowserRouter>
     
    </>
  )
}

export default App
