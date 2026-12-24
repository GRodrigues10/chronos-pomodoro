import {
  HouseIcon,
  MoonIcon,
  SettingsIcon,
  SunIcon,
  TimerIcon,
} from "lucide-react";
import styles from "./styles.module.css";
import { useEffect, useState } from "react";

// type MenuProps = {
//   children:React.ReactNode;//Serve para que eu tenha diversos tipos juntos
// }

type AvaliableThemes = "dark" | "light";

function Menu() {
  const [theme, setTheme] = useState<AvaliableThemes>(() => {
    const storageTheme =
      (localStorage.getItem("theme") as AvaliableThemes) || "dark"; //LOCALSTORAGE VAI RETORNAR OU DARK OU LIGHT
    return storageTheme;
  });
  const nextThemeIcon = {
    dark: <SunIcon />,
    light: <MoonIcon />,
  };
  const handleThemeChange = (
    evt: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
  ) => {
    evt.preventDefault(); //Não segue o link.
    setTheme((prevTheme) => {
      const nextTheme = prevTheme === "dark" ? "light" : "dark";
      return nextTheme;
    });
  };
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);

    // return () => {
    //   console.log('Olha, este componente será atualizado');
    // }
  }, [theme]);
  return (
    <nav className={styles.menu}>
      <a
        href="#"
        className={styles.menuLink}
        aria-label="Ir para a Home"
        title="Home"
      >
        <HouseIcon />
      </a>
      <a
        href="#"
        className={styles.menuLink}
        aria-label="Ver Histórico"
        title="Histórico"
      >
        <TimerIcon />
      </a>
      <a
        href="#"
        className={styles.menuLink}
        aria-label="Ir para Configurações"
        title="Configurações"
      >
        <SettingsIcon />
      </a>
      <a
        href="#"
        className={styles.menuLink}
        aria-label="Mudar Tema"
        title="Mudar Tema"
        onClick={handleThemeChange}
      >
       {nextThemeIcon[theme]}
      </a>
    </nav>
  );
}

export default Menu;
