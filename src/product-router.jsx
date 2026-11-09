import React from 'react'
import { Link, useApp } from './ui'
const routes = {
  '/':'/so/home', '/market':'/so/market', '/community':'/so/community', '/my-souls':'/so/mine', '/resources':'/so/docs',
  '/create':'/so/create/create', '/import':'/so/create/import',
  '/wrap-link':'/so/create/join', '/collections/create':'/so/create/collection',
}
export function usePathname() {
  const { route } = useApp()
  const prefix = Object.keys(routes).find(path => route === routes[path] || route.startsWith(routes[path] + '/'))
  return prefix ? (prefix === '/' ? '/' : prefix + route.slice(routes[prefix].length)) : route
}
export default function ProductLink({href,children,...props}) {
  return <Link to={routes[href] || href} {...props}>{children}</Link>
}
