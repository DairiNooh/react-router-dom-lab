const BASE_URL = import.meta.env.VITE_API_BASE_URL

// GET all mailboxes
export const getMailboxes = async () => {
  const res = await fetch(`${BASE_URL}/mailboxes`)

  if (!res.ok) {
    throw new Error('Failed to fetch mailboxes')
  }

  return res.json()
}

// GET single mailbox by ID
export const getMailboxById = async (id) => {
  const res = await fetch(`${BASE_URL}/mailboxes/${id}`)

  if (!res.ok) {
    throw new Error('Mailbox not found')
  }

  return res.json()
}

// CREATE mailbox  (IMPORTANT: boxSize, NOT size)
export const createMailbox = async ({ boxOwner, boxSize }) => {
  const res = await fetch(`${BASE_URL}/mailboxes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      boxOwner,
      boxSize,
    }),
  })

  if (!res.ok) {
    throw new Error('Failed to create mailbox')
  }

  return res.json()
}
