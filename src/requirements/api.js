import { useEffect, useState } from 'react'
import { request } from '../data/api'

export const postRequirement = (data) => request('/requirements', { method: 'POST', body: data })
export const postReply = (ref, data) => request(`/requirements/${encodeURIComponent(ref)}/replies`, { method: 'POST', body: data })
export const getRequirement = (ref, opts) => request(`/requirements/${encodeURIComponent(ref)}`, opts)

/** Live requirements. `items` stays null until the first answer. */
export function useRequirements() {
  const [state, setState] = useState({ items: null, error: false })
  useEffect(() => {
    let on = true
    request('/requirements')
      .then((res) => { if (on) setState({ items: Array.isArray(res?.items) ? res.items : [], error: false }) })
      .catch(() => { if (on) setState({ items: null, error: true }) })
    return () => { on = false }
  }, [])
  return state
}
