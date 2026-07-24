import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import ContactForm from './Components/ContactForm'
import ContactList from './Components/ContactList'
import { DataProvider } from './Components/Context/DataContext'


function App() {
 
  return (
    <>
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ContactForm/>}></Route>
          <Route path="/ContactList" element={<ContactList/>}></Route>
        </Routes>
      </BrowserRouter>
      </DataProvider>
    </>
  )
}

export default App
