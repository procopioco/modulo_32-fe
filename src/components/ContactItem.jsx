import { useDispatch } from 'react-redux'
import styled from 'styled-components'
import { removeContact } from '../store/actions/contactActions.js'

const ContactItem = ({ contact, onEdit }) => {
  const dispatch = useDispatch()

  const handleRemove = () => {
    dispatch(removeContact(contact.id))
  }

  return (
    <Card>
      <ContactInfo>
        <ContactName>{contact.name}</ContactName>
        <ContactDetail>{contact.email}</ContactDetail>
        <ContactDetail>{contact.phone}</ContactDetail>
      </ContactInfo>
      <Actions>
        <ActionButton type="button" onClick={() => onEdit(contact)}>
          Editar
        </ActionButton>
        <RemoveButton type="button" onClick={handleRemove}>
          Remover
        </RemoveButton>
      </Actions>
    </Card>
  )
}

const Card = styled.article`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f8fafc;
  padding: 18px;
  border-radius: 14px;
  border: 1px solid #cbd5e1;
`

const ContactInfo = styled.div`
  display: grid;
  gap: 6px;
`

const ContactName = styled.h3`
  margin: 0;
  font-size: 1.05rem;
  color: #102a43;
`

const ContactDetail = styled.p`
  margin: 0;
  color: #334e68;
  font-size: 0.95rem;
`

const Actions = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`

const ActionButton = styled.button`
  border: none;
  border-radius: 10px;
  background: #2b6cb0;
  color: white;
  padding: 10px 14px;
  font-size: 0.9rem;
`

const RemoveButton = styled(ActionButton)`
  background: #c53030;
`

export default ContactItem
