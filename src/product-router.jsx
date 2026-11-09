import React from 'react'
import { Link, useApp } from './ui'
const routes = {
  '/create':'/so/create/create', '/import':'/so/create/import',
  '/wrap-link':'/so/create/join', '/collections/create':'/so/create/collection',
}
export function usePathname() {
  const { route } = useApp()
  return Object.keys(routes).find(path => routes[path] === route) || route
}
export default function ProductLink({href,children,...props}) {
  return <Link to={routes[href] || href} {...props}>{children}</Link>
}
