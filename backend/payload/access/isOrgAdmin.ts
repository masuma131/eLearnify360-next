import type { Access } from 'payload'

export const isOrgAdmin: Access = ({ req: { user } }) => {
  if (!user) return false
  return user.role === 'org-admin' || user.role === 'super-admin'
}