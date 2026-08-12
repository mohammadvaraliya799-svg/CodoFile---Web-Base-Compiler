import React, { createContext, useReducer } from 'react'
import Register from './Screens/Register'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Login from './Screens/Login';
import Python from './Editor/Python';
import Html from './Editor/Html';
import JavaScript from './Editor/Javascript';
import Errorpage from './Screens/Errorpage';
import Homepage from './Screens/Homepage';
import Header from './Header';
import Logout from './Screens/Logout';
import { Toaster } from 'react-hot-toast';

import { initialState, reducer } from '../reducer/UseReducer';


export const UsedContext = createContext();
function App() {


  const [state,dispatch] = useReducer(reducer,initialState)

  return (
    <UsedContext.Provider value={{state,dispatch}}>
    <div>
        <Toaster
          position='top-center'
          toastOptions={{
            success:{
              theme:{
                primary:'#4aed88'
              }
            }
          }}
        />
      </div>
      <BrowserRouter>
      <Header/>
        <Routes>
          <Route path='/' element={<Homepage/>}/>      
          <Route path='/register' element={<Register/>} />
          <Route path='/login' element={<Login/>}/>      
          <Route path='/logout' element={<Logout/>}/>      
          <Route path='/editor/python' element={<Python/>}/>
          <Route path='/editor/javascript' element={<JavaScript/>}/>
          <Route path='/editor/html' element={<Html/>}/>
          <Route path='/editor/css' element={<Html/>}/>

          <Route path='*' element={<Errorpage/>}/>
        </Routes>
      </BrowserRouter>
    </UsedContext.Provider>
  )
}

export default App