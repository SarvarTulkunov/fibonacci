import { lesson } from '../../lesson/LessonShell'
import { config } from './steps'
import Scene from './Scene'
export default lesson({
  ...config,
  Scene,
  summary:
    'Yoylarning yarmi yuqorida, yarmi pastda. Bo‘laklar ko‘paygan sari asos πr ga, balandlik r ga yaqinlashadi. Demak, S = πr².',
})
