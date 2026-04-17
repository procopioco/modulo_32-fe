import { useState } from 'react'
import styled from 'styled-components'
import ContactForm from './components/ContactForm.jsx'
import ContactList from './components/ContactList.jsx'

const App = () => {
  const [selectedContact, setSelectedContact] = useState(null)

  const handleEdit = (contact) => {
    setSelectedContact(contact)
  }

  const handleClearSelection = () => {
    setSelectedContact(null)
  }

  return (
    <AppWrapper>
      <Header>Lista de Contatos</Header>
      <Content>
        <ContactForm selectedContact={selectedContact} onClearSelection={handleClearSelection} />
        <ContactList onEdit={handleEdit} />
      </Content>
    </AppWrapper>
  )
}

const AppWrapper = styled.main`
  min-height: 100vh;
  padding: 40px 24px;
  background: #eef2f7;
  display: flex;
  flex-direction: column;
  align-items: center;
`

const Header = styled.h1`
  color: #102a43;
  font-size: 2rem;
  margin-bottom: 24px;
`

const Content = styled.div`
  width: min(1120px, 100%);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`

export default App
