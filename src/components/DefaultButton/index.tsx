type DefaultButtonProps = {
  icon: React.ReactNode;
  color?: "green" | "red";
} & React.ComponentProps<"button">; //tipos do button, caso eu queiera colocar outros atrbutos / propriedades que vem no button.
import styles from "./styles.module.css";
export function DefaultButton({
  icon,
  color = "green",
  ...props
}: DefaultButtonProps) {
  return (
    <button {...props} className={`${styles.button} ${styles[color]}`}>
      {icon}
    </button>
  );
}
