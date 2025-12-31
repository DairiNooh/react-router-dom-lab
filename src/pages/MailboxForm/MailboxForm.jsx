import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createMailbox } from '../../services/mailboxService'

const MailboxForm = () => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    boxOwner: '',
    boxSize: 'Small',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const mailbox = await createMailbox({
        boxOwner: formData.boxOwner.trim(),
        boxSize: formData.boxSize,
      })

      navigate(`/mailboxes/${mailbox._id}`)
    } catch (err) {
      console.error(err)
      setError('Failed to create mailbox')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <h2>New Mailbox</h2>

      {loading && <p>Submitting…</p>}
      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>
          Owner Name
          <input
            type="text"
            name="boxOwner"
            value={formData.boxOwner}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Box Size
          <select
            name="boxSize"
            value={formData.boxSize}
            onChange={handleChange}
          >
            <option value="Small">Small</option>
            <option value="Medium">Medium</option>
            <option value="Large">Large</option>
          </select>
        </label>

        <button type="submit" disabled={loading}>
          Create Mailbox
        </button>
      </form>
    </main>
  )
}

export default MailboxForm
