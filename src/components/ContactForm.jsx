import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'
import { addContact, editContact } from '../store/actions/contactActions.js'

const ContactForm = ({ selectedContact, onClearSelection }) => {
  const dispatch = useDispatch()
  const contacts = useSelector((state) => state.contacts)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (selectedContact) {
      setName(selectedContact.name)
      setEmail(selectedContact.email)
      setPhone(selectedContact.phone)
      setError('')
    } else {
      setName('')
      setEmail('')
      setPhone('')
      setError('')
    }
  }, [selectedContact])

  const resetForm = () => {
    setName('')
    setEmail('')
    setPhone('')
    setError('')
    onClearSelection()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Todos os campos são obrigatórios.')
      return
    }

    const emailExists = contacts.some(
      (contact) =>
        contact.email.toLowerCase() === email.trim().toLowerCase() &&
        contact.id !== selectedContact?.id
    )

    if (emailExists) {
      setError('Este e-mail já está em uso.')
      return
    }

    const contactData = {
      id: selectedContact ? selectedContact.id : `${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
    }

    if (selectedContact) {
      dispatch(editContact(contactData))
      onClearSelection()
    } else {
      dispatch(addContact(contactData))
    }

    resetForm()
  }

  return (
    <FormCard>
      <FormTitle>{selectedContact ? 'Editar Contato' : 'Adicionar Contato'}</FormTitle>
      <form onSubmit={handleSubmit}>
        <Field>
          <Label>Nome</Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field>
          <Label>E-mail</Label>
          <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Field>
          <Label>Telefone</Label>
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </Field>
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <ButtonRow>
          <Button type="submit">{selectedContact ? 'Salvar' : 'Adicionar'}</Button>
          {selectedContact && (
            <SecondaryButton type="button" onClick={resetForm}>
              Cancelar
            </SecondaryButton>
          )}
        </ButtonRow>
      </form>
    </FormCard>
  )
}

const FormCard = styled.section`
  background: #ffffff;
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0 14px 40px rgba(16, 42, 67, 0.08);
`

const FormTitle = styled.h2`
  margin-top: 0;
  margin-bottom: 18px;
  font-size: 1.4rem;
  color: #102a43;
`

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
`

const Label = styled.label`
  font-size: 0.95rem;
  color: #243b53;
`

const Input = styled.input`
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  padding: 12px 14px;
  background: #f8fafc;
  color: #102a43;
  outline: none;

  &:focus {
    border-color: #627d98;
  }
`

const ErrorMessage = styled.p`
  color: #c53030;
  margin: 0 0 16px;
`

const ButtonRow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`

const Button = styled.button`
  border: none;
  border-radius: 12px;
  padding: 12px 18px;
  background: #2f855a;
  color: white;
  font-weight: 600;
`

const SecondaryButton = styled(Button)`
  background: #718096;
`

export default ContactForm
