import React from "react";

function Header(props) {
  console.log(props);

  return (
    <>
      <span>Hello {props.user}, {props.age}</span>
    </>
  );
}

export default Header;