import { logout } from '@features/auth'
import {
  DarkThemeIcon,
  ExitIcon,
  LightThemeIcon,
  UserIcon,
} from '@shared/assets'
import { useAppTheme } from '@shared/hooks'
import { getName } from '@shared/hooks/getName'
import { useAppDispatch, useAppSelector } from '@shared/store'
import { TextButtonIconLeft } from '@shared/ui'
import { Avatar } from '@shared/uIkit'
import { router } from 'expo-router'
import React, { FC, useEffect, useMemo, useRef } from 'react'
import {
  Animated,
  Dimensions,
  PanResponder,
  Text,
  View,
} from 'react-native'
import { switchSideMenu } from '../model/side-menu-slice'
import { getStyles } from './side-menu.styles'

const { width } = Dimensions.get('window')
const DRAWER_WIDTH = width * 0.8

type SideMenuProps = {
  children: React.ReactNode
  disableSwipe: boolean
}

export const SideMenu: FC<SideMenuProps> = ({
  children,
  disableSwipe,
}) => {
  const { theme, themeId, setDark, setLight } = useAppTheme()
  const styles = useMemo(
    () => getStyles(theme, DRAWER_WIDTH),
    [theme],
  )
  const isOpened = useAppSelector((state) => state.sideMenu.isOpened)

  const dispatch = useAppDispatch()
  const translateX = useRef(new Animated.Value(-DRAWER_WIDTH)).current
  const overlayOpacity = useRef(new Animated.Value(0)).current
  const user = useAppSelector((state) => state.auth.user)

  useEffect(() => {
    if (isOpened) {
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(overlayOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start()
    } else {
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: -DRAWER_WIDTH,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(overlayOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start()
    }
  }, [isOpened])

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        if (disableSwipe) return false
        const isFromLeftEdge = gestureState.x0 < 30
        const isHorizontalSwipe =
          Math.abs(gestureState.dx) > Math.abs(gestureState.dy)
        const isSignificantSwipe = Math.abs(gestureState.dx) > 20

        return (
          isFromLeftEdge && isHorizontalSwipe && isSignificantSwipe
        )
      },
      onPanResponderMove: (_, gestureState) => {
        if (!isOpened && gestureState.dx > 0) {
          const newValue = Math.min(
            0,
            -DRAWER_WIDTH + gestureState.dx,
          )
          translateX.setValue(newValue)
          overlayOpacity.setValue(gestureState.dx / DRAWER_WIDTH)
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        const { dx, vx } = gestureState

        if (dx > DRAWER_WIDTH * 0.3 || vx > 0.5) {
          dispatch(switchSideMenu(true))
        } else {
          Animated.parallel([
            Animated.timing(translateX, {
              toValue: -DRAWER_WIDTH,
              duration: 200,
              useNativeDriver: true,
            }),
            Animated.timing(overlayOpacity, {
              toValue: 0,
              duration: 200,
              useNativeDriver: true,
            }),
          ]).start()
        }
      },
    }),
  ).current

  const drawerPanResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return (
          isOpened &&
          Math.abs(gestureState.dx) > Math.abs(gestureState.dy)
        )
      },
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dx < 0) {
          const newValue = Math.max(-DRAWER_WIDTH, gestureState.dx)
          translateX.setValue(newValue)
          overlayOpacity.setValue(
            1 - Math.abs(gestureState.dx) / DRAWER_WIDTH,
          )
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        const { dx, vx } = gestureState

        if (dx < -DRAWER_WIDTH * 0.3 || vx < -0.5) {
          dispatch(switchSideMenu(false))
        } else {
          Animated.parallel([
            Animated.timing(translateX, {
              toValue: 0,
              duration: 200,
              useNativeDriver: true,
            }),
            Animated.timing(overlayOpacity, {
              toValue: 1,
              duration: 200,
              useNativeDriver: true,
            }),
          ]).start()
        }
      },
    }),
  ).current

  return (
    <>
      <View
        style={styles.flex}
        {...(disableSwipe ? {} : panResponder.panHandlers)}
      >
        {children}
      </View>

      <Animated.View
        style={[
          styles.overlay,
          {
            opacity: overlayOpacity,
            pointerEvents: isOpened ? 'auto' : 'none',
          },
        ]}
      >
        <View
          style={styles.overlayTouch}
          onTouchEnd={() => dispatch(switchSideMenu(false))}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.drawer,
          {
            transform: [{ translateX }],
          },
        ]}
        {...drawerPanResponder.panHandlers}
      >
        <View style={styles.drawerContent}>
          <View>
            <View style={styles.wrapper}>
              <Avatar size="medium" style={styles.icon} />
              <Text style={styles.drawerTitle}>
                {user?.firstName
                  ? getName(user?.firstName)
                  : getName(String(user?.email))}
              </Text>
            </View>

            <TextButtonIconLeft
              onPress={() => {
                dispatch(switchSideMenu(false))
                router.navigate(`/(user)/${123}`)
              }}
              style={styles.profile}
              text={`profile${user?.firstName ? ' - ' + getName(user?.firstName) : ' - ' + getName(String(user?.email))}`}
              icon={<UserIcon />}
            />
            <TextButtonIconLeft
              onPress={() => {
                dispatch(logout())
                router.replace('/(auth)/login')
              }}
              text="Exit"
              icon={<ExitIcon />}
            />
          </View>
          <TextButtonIconLeft
            onPress={() =>
              themeId === 'light' ? setDark() : setLight()
            }
            text={themeId === 'light' ? 'Light theme' : 'Dark theme'}
            icon={
              themeId === 'light' ? (
                <LightThemeIcon />
              ) : (
                <DarkThemeIcon />
              )
            }
          />
        </View>
      </Animated.View>
    </>
  )
}
