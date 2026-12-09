type DefaultInputProps = {
  id:string;
} & React.ComponentProps<'input'>; //tipos do input, caso eu queiera colocar outros atrbutos / propriedades que vem no input.

export function DefaultInput({id, type }: DefaultInputProps) {
  return (
    <>
      <label htmlFor={id}>task</label>
      <input type={type} id={id} />
    </>
  );
}
