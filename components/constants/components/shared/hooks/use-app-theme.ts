import { useAppDispatch, useAppSelector } from '@shared/store/store'
import {
  APP_DARK_COLOR_THEME,
  APP_LIGHT_COLOR_THEME,
} from '@shared/styles/theme/theme'
import { switchTheme } from '@shared/styles/theme/theme-slice'
import { useCallback } from 'react'

export const useAppTheme = () => {
  const dispatch = useAppDispatch()
  const theme = useAppSelector((state) => state.theme.color)
  const themeId = useAppSelector((state) => state.theme.id)

  const setLight = useCallback(
    () =>
      dispatch(
        switchTheme({ id: 'light', color: APP_LIGHT_COLOR_THEME }),
      ),
    [dispatch],
  )

  const setDark = useCallback(
    () =>
      dispatch(
        switchTheme({ id: 'dark', color: APP_DARK_COLOR_THEME }),
      ),
    [dispatch],
  )

  return { theme, themeId, setLight, setDark }
}
