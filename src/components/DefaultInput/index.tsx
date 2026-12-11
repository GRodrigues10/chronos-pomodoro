type DefaultInputProps = {
  id:string;
  labelText: string;
} & React.ComponentProps<'input'>; //tipos do input, caso eu queiera colocar outros atrbutos / propriedades que vem no input.
import styles from './styles.module.css'
export function DefaultInput({id, type, labelText, ...rest }: DefaultInputProps) {
  return (
    <>
   
      <label htmlFor={id}>{labelText}</label>
      <input type={type} id={id} {...rest} className={styles.input} placeholder='Digite algo'/>
    </>
  )

  
}
