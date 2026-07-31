import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import ContactForm from './Components/ContactForm'
import ContactList from './Components/ContactList'
import { DataProvider } from './Components/Context/DataContext'
import EditContact from './Components/EditContact'


function App() {
 
  return (
    <>
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ContactForm/>}></Route>
          <Route path="/ContactList" element={<ContactList/>}></Route>
          <Route path="/edit/:id" element={<EditContact/>}></Route>
        </Routes>
      </BrowserRouter>
      </DataProvider>
    </>
  )
}

export default App
