import { useRef, useState, useEffect, useContext, useCallback } from 'react'
import Navbar from './components/Navbar'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Signup from './components/Signup'
import Login from './components/Login'
import user_context from './context/user_context'
import Store from './components/Store'
import AddItemForm from './components/AddItem'
import item_context from './context/items_context'
import ViewPage from './components/ViewPage'
import CardView from './components/CardView'
import search_context from './context/searchRef'
import SearchPage from './components/SearchPage'
import Swapproduct from './components/Swapproduct'
import target_context from "./context/targetItem.js"
import UserProfile from './components/UserProfile.jsx'
import Introduction from './components/Introduction.jsx'
import socket from "./service/socketIoService.js"
import notificationService from './service/notificationService.js'
import swapicon from "../public/swap.svg"
import MyItems from './components/MyItems.jsx'
import SwapRequest from './components/SwapRequest.jsx'

function App() {
  const [user, setuser] = useState({ user: null })
  const [items, setItems] = useState([{}])
  const searchRef = useRef(null)
  const [targetItem, settargetItem] = useState({})

  const router = createBrowserRouter([
    {
      path: "/",
      element: <> <Navbar /> <Introduction /> </>
    },
    {
      path: "/signup",
      element: <Signup />
    },
    {
      path: "/login",
      element: <Login />
    },
    {
      path: "/store",
      element: <> <Navbar /> <Store /> </>
    },
    {
      path: "/addItem",
      element: <><AddItemForm /></>
    },
    {
      path: "/viewItem/:itemId",
      element: <> <Navbar /> <ViewPage /></>
    },
    {
      path: "/card",
      element: <> <CardView /> </>
    },
    {
      path: "/search/:query",
      element: <> <Navbar /> <SearchPage /> </>
    },
    {
      path: "/swapItem/:item_id",
      element: <><Navbar /> <Swapproduct /> </>
    },
    {
      path: "/profile",
      element: <><UserProfile /></>
    },
    {
      path: "/userItems",
      element: <> <Navbar /> <MyItems /> </>
    },
    {
      path: "/swap/request",
      element: <><Navbar /> <SwapRequest /> </>
    }
  ])

  const handle_real_time_notification = useCallback(({ from, title }) => {
    console.log("hello receive notification")
    const notificationOptions = {
      body: title,
      icon: swapicon,
      vibrate: [200, 100, 200]
    };
    notificationService.showNotification("Swap Request", notificationOptions)
  })


  useEffect(() => {
    socket.socket.on('receive:request', handle_real_time_notification)

    return () => {
      socket.socket.off('recieve-request')
    }
  }, [socket])


  return (
    <>

      <target_context.Provider value={{ targetItem, settargetItem }}>
        <search_context.Provider value={{ searchRef }}>
          <item_context.Provider value={{ items, setItems }} >
            <user_context.Provider value={{ user, setuser }}>
              <RouterProvider router={router} />
            </user_context.Provider>
          </item_context.Provider>
        </search_context.Provider>
      </target_context.Provider>
    </>
  )
}

export default App