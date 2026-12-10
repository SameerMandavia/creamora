import { useContext } from 'react'
import { CommerceContext } from './CommerceContextValue'

export function useCommerce() {
  return useContext(CommerceContext)
}
