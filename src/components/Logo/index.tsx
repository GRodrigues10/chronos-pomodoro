import { TimerIcon } from 'lucide-react'
import styles from './styles.module.css'

// type LogoProps = {
//   children:React.ReactNode;//Serve para que eu tenha diversos tipos juntos
// }



function Logo(){ 
  return (
    <div className={styles.logo}>
      <a href="#" className={styles.logoLink}><TimerIcon/><span>CHRONOS</span></a>
    </div>
  )
}

export default Logo