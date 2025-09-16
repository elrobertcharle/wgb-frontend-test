'use client'

import { createContext, useContext, useState, Dispatch, SetStateAction } from 'react'

type AppContextType = {
  isMenuOpen: boolean
  setIsMenuOpen: Dispatch<SetStateAction<boolean>>
  isSearchFocused: boolean
  setIsSearchFocused: Dispatch<SetStateAction<boolean>>
}

const AppContext = createContext<AppContextType>({
  isMenuOpen: false,
  setIsMenuOpen: () => { },
  isSearchFocused: false,
  setIsSearchFocused: () => { },
})

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchFocused, setIsSearchFocused] = useState(false)

  return (
    <AppContext.Provider value={{ isMenuOpen, setIsMenuOpen, isSearchFocused, setIsSearchFocused }}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppProvider = () => useContext(AppContext)
