import React from 'react'
import Header from './componets/Header'
import Main from './componets/Main'
import Fotter from './componets/Fotter'


const App = () => {
  return (
    <div>
      <div className=' mx-auto'>
        <Header />
        <Main />
        <div className='max-w-[97%] mx-auto'>
          <Fotter/>
        </div>
      </div>
    </div>
  )
}

export default App
