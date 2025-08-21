import React from 'react';
interface Props {
  name: string;
}
function Children(props: Props) {
  return (
    <div>
      <h3>Họ và tên bên component con: {props.name}</h3>
    </div>
  );
}

export default Children;
