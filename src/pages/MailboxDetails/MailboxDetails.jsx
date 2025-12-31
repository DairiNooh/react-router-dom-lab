import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getMailboxById } from '../../services/mailboxService'

const MailboxDetails = () => {
  const { mailboxId } = useParams()
  const [mailbox, setMailbox] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchMailbox = async () => {
      try {
        const data = await getMailboxById(mailboxId)
        setMailbox(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchMailbox()
  }, [mailboxId])

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>

  return (
    <main>
      <h2>Mailbox Details</h2>
      <p><strong>Box Number:</strong> {mailbox._id}</p>
      <p><strong>Owner:</strong> {mailbox.boxOwner}</p>
      <p><strong>Size:</strong> {mailbox.size}</p>
    </main>
  )
}

export default MailboxDetails
