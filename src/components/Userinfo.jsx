// import React from 'react'

// function Userinfo(props) {
//   return (
//     <>
//     <h2>Name:{props.name}</h2>
//     <h2>age:{props.age}</h2>
//     <h2>Address:{props.address}</h2>
//     </>
//   )
// }

// export default Userinfo

import React from 'react'

function Userinfo({name, age, address}) {
  return (
    <div>
      <h2>Name: {name}</h2>
      <h4>Age: {age}</h4>
      <p>Address: {address}</p>
    </div>
  )
}

export default Userinfo