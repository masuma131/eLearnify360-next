import type { Access } from 'payload'

export const isOrgMember: Access = ({ req: { user } }) => {
  if (!user) return false
  
  if (user.role === 'super-admin') return true
  
  // Filter by organization
  if (user.organization) {
    return {
      organization: {
        equals: user.organization,
      },
    }
  }
  
  return false
}