import { type PropsWithChildren } from 'react'

export const MainLayout = ({children} : PropsWithChildren) => {
  return (
    <div className='min-h-screen'>{children}</div>
  )
}
