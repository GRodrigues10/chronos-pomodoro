import { HouseIcon, SettingsIcon, SunIcon, TimerIcon } from 'lucide-react'
import styles from './styles.module.css'

// type MenuProps = {
//   children:React.ReactNode;//Serve para que eu tenha diversos tipos juntos
// }



function Menu(){ 
  return (
    <nav className={styles.menu}>
      <a href="#" className={styles.menuLink}><TimerIcon/></a>
      <a href="#" className={styles.menuLink}><HouseIcon/></a>
      <a href="#" className={styles.menuLink}><SettingsIcon/></a>
      <a href="#" className={styles.menuLink}><SunIcon/></a>
    </nav>
  )
}

export default Menu