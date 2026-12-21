import { Outlet, ScrollRestoration } from 'react-router'

/** Moldura comum a todas as páginas. */
export default function RootLayout() {
  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  )
}
