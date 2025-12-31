import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMailboxes } from '../../services/mailboxService'

const MailboxList = () => {
  const [mailboxes, setMailboxes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchMailboxes = async () => {
      try {
        const data = await getMailboxes()
        setMailboxes(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchMailboxes()
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>

  return (
    <main>
      <h2>Mailboxes</h2>
      {mailboxes.map((mailbox) => (
        <div key={mailbox._id} className="mail-box">
          <Link to={`/mailboxes/${mailbox._id}`}>
            <p>Box #{mailbox._id}</p>
          </Link>
        </div>
      ))}
    </main>
  )
}

export default MailboxList
