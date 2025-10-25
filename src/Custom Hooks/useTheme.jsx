import React, { useContext } from 'react'
import { ThemeContext } from '../auth provider/ThemeProvider'

export default function useTheme() {
    const themeInfo = useContext(ThemeContext);
  return (themeInfo)
}
