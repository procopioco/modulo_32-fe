import { useSelector } from 'react-redux'
import styled from 'styled-components'
import ContactItem from './ContactItem.jsx'

const ContactList = ({ onEdit }) => {
  const contacts = useSelector((state) => state.contacts)

  return (
    <ListCard>
      <ListTitle>Contatos</ListTitle>
      {contacts.length === 0 ? (
        <EmptyMessage>Nenhum contato adicionado ainda.</EmptyMessage>
      ) : (
        <List>
          {contacts.map((contact) => (
            <ContactItem key={contact.id} contact={contact} onEdit={onEdit} />
          ))}
        </List>
      )}
    </ListCard>
  )
}

const ListCard = styled.section`
  background: #ffffff;
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0 14px 40px rgba(16, 42, 67, 0.08);
`

const ListTitle = styled.h2`
  margin-top: 0;
  margin-bottom: 18px;
  color: #102a43;
`

const EmptyMessage = styled.p`
  color: #486581;
`

const List = styled.div`
  display: grid;
  gap: 16px;
`

export default ContactList
