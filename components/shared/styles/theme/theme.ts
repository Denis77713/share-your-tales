export const colors = {
  grayscale: {
    white: '#ffffff',
    background: '#F4F5F4',
    border: '#DEDEDE',
    placeholder: '#CFCFCF',
    disabled: '#9B9B9B',
    caption: '#696969',
    primaryText: '#303030',
    secondaryText: '#1B1B1B',
    black: '#131313',
  },
  lime: {
    light: '#B8DE64',
    primary: '#87B71F',
    dark: '#618909',
  },
  green: {
    primary: '#75C537',
  },
  red: {
    error: '#C2534C',
  },
  DEFAULT: '#F5F5F5',
  PRESS_DARK: '#696969',
  PRESS_LIGHT: '#EBEBEB',
}

export type Colors = typeof colors

export const APP_LIGHT_COLOR_THEME = {
  background: {
    black: '#131313',
    bgPrimary: '#FFFFFF',
    bgPrimaryOpacity: 'rgba(0, 0, 0, 0.5)',
    bgSecondary: '#F4F5F4',
    bgTertiary: '#DEDEDE',
    bgOverlay: 'rgba(48, 48, 48, 0.8)',
    registrationSuccess: '#87B71F',
  },
  border: {
    borderDefault: '#87B71F',
    borderAccent: '#131313',
    borderDisabled: '#9B9B9B',
    borderPositive: '#87B71F',
    borderNegative: '#C2534C',
    borderUnderline: '#87B71F',
  },
  text: {
    contrast: '#FFFFFF',

    registrationSuccess: '#FFFFFF',
    textPrimary: '#131313',
    title: '#87B71F',
    textButton: {
      large: {
        textButtonInitial: '#FFFFFF',
        textButtonPressed: '#FFFFFF',
        textButtonDisabled: '#9B9B9B',
        textButtonError: '#C2534C',
      },
      medium: {
        textButtonInitial: '#87B71F',
        textButtonPressed: '#FFFFFF',
        textButtonDisabled: '#9B9B9B',
        textButtonError: '#C2534C',
      },
      small: {
        textButtonInitial: '#FFFFFF',
        textButtonPressed: '#FFFFFF',
        textButtonDisabled: '#9B9B9B',
        textButtonError: '#C2534C',
      },
    },
    textTab: {
      initial: '#131313',
      active: '#FFFFFF',
    },
  },
  icon: {
    avatar: {
      icon: '#9B9B9B',
      secondary: '#DEDEDE',
    },
    iconPrimary: '#131313',
    iconSecondary: '#9B9B9B',
    iconTertiary: '#DEDEDE',
    iconContrast: '#FFFFFF',
    iconOnColor: '#FFFFFF',
    iconAccent: '#87B71F',
    iconPositive: '#87B71F',
    iconNegative: '#C2534C',
    iconDisabled: '#696969',
    iconInitial: '#CFCFCF',
    photoCamera: {
      ellipse: '#87B71F',
      icon: '#FFFFFF',
    },
    eyeIcon: {
      initial: '#9B9B9B',
      typing: '#131313',
      disabled: '#DEDEDE',
      success: '#B8DE64',
      error: '#C2534C',
    },
    spinner: {
      large: {
        spinner: '#C3DB90',
        icon: '#618909',
      },
      medium: {
        spinner: '#9B9B9B',
        icon: '#618909',
      },
      small: {
        spinner: '#C3DB90',
        icon: '#618909',
      },
    },
    iconPlus: {
      color: {
        initial: '#87B71F',
        pressed: '#618909',
        disabled: '#DEDEDE',
      },
      icon: {
        initial: '#FFFFFF',
        pressed: '#FFFFFF',
        disabled: '#9B9B9B',
      },
    },
  },
  control: {
    datePicker: {
      bg: '#FFFFFF',
      top: '#87B71F',
      bottom: '#C2534C',
      opacity: 'rgba(0, 0, 0, 0.4)',
      title: '#131313',
    },
    delete: {
      color: '#C2534C',
      text: '#FFFFFF',
      icon: '#FFFFFF',
    },
    imageUpload: {
      border: '#87B71F',
      icon: '#87B71F',
      background: '#F4F5F4',
      text: '#131313',
    },
    backArrow: '#131313',
    button: {
      large: {
        buttonInitial: '#87B71F',
        buttonPressed: '#618909',
        buttonDisabled: '#DEDEDE',
        buttonLoading: '#87B71F',
      },
      medium: {
        buttonInitial: '#FFFFFF',
        buttonPressed: '#87B71F',
        buttonDisabled: '#DEDEDE',
        buttonLoading: '#FFFFFF',
      },
      small: {
        buttonInitial: '#87B71F',
        buttonPressed: '#618909',
        buttonDisabled: '#DEDEDE',
        buttonLoading: '#87B71F',
      },
    },
    textButton: {
      initial: '#B8DE64',
      pressed: '#75C537',
      disabled: '#696969',
    },
    textButtonIconLeft: {
      initial: '#131313',
      pressed: '#618909',
      disabled: '#DEDEDE',
    },
    inputColor: {
      initial: '#9B9B9B',
      label: '#9B9B9B',
      placeholder: '#9B9B9B',
      typing: '#131313',
      disabled: '#DEDEDE',
      success: '#87B71F',
      error: '#C2534C',
      cursorColor: '#87B71F',
    },
    tab: {
      initial: '#F4F5F4',
      active: '#87B71F',
    },
    checkbox: {
      checked: {
        backgroundColor: '#DEDEDE',
        border: 'transparent',
        icon: '#618909',
      },
      unchecked: {
        backgroundColor: 'transparent',
        border: '#696969',
        icon: '#618909',
      },
    },
  },
  post: {
    background: '#F4F5F4',
    title: '#131313',
    date: '#9B9B9B',
    userName: '#9B9B9B',
    likesActive: '#87B71F',
    likes: '#9B9B9B',
    likesCount: '#131313',
    share: '#131313',
  },
}

export const APP_DARK_COLOR_THEME = {
  background: {
    black: '#131313',
    bgPrimary: '#131313',
    bgPrimaryOpacity: 'rgba(0, 0, 0, 0.5)',
    bgSecondary: '#1B1B1B',
    bgTertiary: '#303030',
    bgOverlay: 'rgba(48, 48, 48, 0.8)',
    registrationSuccess: '#B8DE64',
  },
  border: {
    borderDefault: '#696969',
    borderAccent: '#FFFFFF',
    borderDisabled: '#303030',
    borderPositive: '#87B71F',
    borderNegative: '#C2534C',
    borderUnderline: '#B8DE64',
  },
  text: {
    contrast: '#FFFFFF',
    title: '#B8DE64',
    textPrimary: '#FFFFFF',
    registrationSuccess: '#131313',

    textButton: {
      large: {
        textButtonInitial: '#B8DE64',
        textButtonPressed: '#131313',
        textButtonDisabled: '#696969',
        textButtonError: '#C2534C',
      },
      medium: {
        textButtonInitial: '#B8DE64',
        textButtonPressed: '#131313',
        textButtonDisabled: '#696969',
        textButtonError: '#C2534C',
      },
      small: {
        textButtonInitial: '#B8DE64',
        textButtonPressed: '#131313',
        textButtonDisabled: '#696969',
        textButtonError: '#C2534C',
      },
    },
    textTab: {
      initial: '#FFFFFF',
      active: '#  131313',
    },
  },
  icon: {
    avatar: {
      icon: '#131313',
      secondary: '#303030',
    },
    iconPrimary: '#FFFFFF',
    iconSecondary: '#DEDEDE',
    iconTertiary: '#696969',
    iconContrast: '#131313',
    iconOnColor: '#FFFFFF',
    iconAccent: '#B8DE64',
    iconPositive: '#B8DE64',
    iconNegative: '#C2534C',
    iconDisabled: '#696969',
    iconInitial: '#303030',
    photoCamera: {
      ellipse: '#B8DE64',
      icon: '#131313',
    },
    eyeIcon: {
      initial: '#696969',
      typing: '#DEDEDE',
      disabled: '#696969',
      success: '#B8DE64',
      error: '#C2534C',
    },
    spinner: {
      large: {
        spinner: '#979797',
        icon: '#B8DE64',
      },
      medium: {
        spinner: '#898989',
        icon: '#B8DE64',
      },
      small: {
        spinner: '#898989',
        icon: '#B8DE64',
      },
    },

    iconPlus: {
      color: {
        initial: '#B8DE64',
        pressed: '#131313',
        disabled: '#DEDEDE',
      },
      icon: {
        initial: '#131313',
        pressed: '#B8DE64',
        disabled: '#9B9B9B',
      },
    },
  },
  control: {
    datePicker: {
      bg: '#131313',
      top: '#B8DE64',
      bottom: '#C2534C',
      opacity: 'rgba(255, 255, 255, 0.4)',
      title: '#ffffff',
    },
    delete: {
      color: '#C2534C',
      text: '#FFFFFF',
      icon: '#FFFFFF',
    },
    imageUpload: {
      border: '#696969',
      icon: '#B8DE64',
      background: '#303030',
      text: '#FFFFFF',
    },
    backArrow: '#ffffff',
    button: {
      large: {
        buttonInitial: '#303030',
        buttonPressed: '#B8DE64',
        buttonDisabled: '#303030',
        buttonLoading: '#303030',
      },
      medium: {
        buttonInitial: '#131313',
        buttonPressed: '#B8DE64',
        buttonDisabled: '#131313',
        buttonLoading: '#131313',
      },
      small: {
        buttonInitial: '#131313',
        buttonPressed: '#B8DE64',
        buttonDisabled: '#131313',
        buttonLoading: '#131313',
      },
    },
    textButton: {
      initial: '#87B71F',
      pressed: '#618909',
      disabled: '#DEDEDE',
    },
    textButtonIconLeft: {
      initial: '#FFFFFF',
      pressed: '#B8DE64',
      disabled: '#696969',
    },
    inputColor: {
      initial: '#696969',
      label: '#9B9B9B',
      placeholder: '#696969',
      typing: '#FFFFFF',
      disabled: '#696969',
      success: '#B8DE64',
      error: '#C2534C',
      cursorColor: '#B8DE64',
    },
    tab: {
      initial: '#303030',
      active: '#B8DE64',
    },
    checkbox: {
      checked: {
        backgroundColor: '#303030',
        border: 'transparent',
        icon: '#B8DE64',
      },
      unchecked: {
        backgroundColor: 'transparent',
        border: '#696969',
        icon: '#B8DE64',
      },
    },
  },
  post: {
    background: '#1B1B1B',
    title: '#FFFFFF',
    date: '#9B9B9B',
    userName: '#9B9B9B',
    likesActive: '#B8DE64',
    likes: '#DEDEDE',
    likesCount: '#9B9B9B',
    share: '#DEDEDE',
  },
}
export type AppColorTheme = typeof APP_LIGHT_COLOR_THEME

export interface AppTheme {
  id: string
  color: AppColorTheme
}
