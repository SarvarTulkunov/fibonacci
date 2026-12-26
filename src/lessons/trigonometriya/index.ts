import { lesson } from '../../lesson/LessonShell'
import { config } from './steps'
import Scene from './Scene'
export default lesson({
  ...config,
  Scene,
  summary:
    'Birlik aylanada x = cos θ va y = sin θ. Nuqtaning balandligini burchak bo‘yicha chizsangiz, sinus to‘lqini hosil bo‘ladi.',
})
