import { createFileRoute } from '@tanstack/react-router'
import { Navbar } from '../component/navbar'
import { Home } from '../component/home'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <main
      // style={{
      //   backgroundColor: '#fd0',
      //   padding: '20px',
      //   width: '100vh',
      //   height: '100vh',
      // }}

      className="w-screen h-screen bg-yellow-400 p-5"
    >
      <Navbar />
      <Home />
    </main>
  )
}
