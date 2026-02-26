import './App.css'
import Header from './component/Header'
import Sidebar from './pages/Sidebar'

function App() {

  return (
    <>
      <div className='bg-[#F7F7F7] p-4'>
        <div className='flex gap-4 '>

          <div className='hidden lg:block'>
            <Sidebar />
          </div>
          <div className='w-full'>
            <Header />
          </div>
        </div>
      </div>
    </>
  )
}

export default App


// import './App.css'
// import Header from './component/Header'
// import Sidebar from './pages/Sidebar'

// function App() {
//   return (
//     <div className='bg-[#F7F7F7] min-h-screen p-4'>
//       <div className='flex gap-4 h-[calc(100vh-2rem)]'>

//         {/* Sidebar */}
//         <Sidebar />

//         {/* Main Content */}
//         <div className='flex-1 overflow-hidden'>
//           <Header />
//         </div>

//       </div>
//     </div>
//   )
// }

// export default App