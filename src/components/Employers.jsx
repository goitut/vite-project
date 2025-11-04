import React from 'react'

function Employers({firstName, lastNmae, contact}) {
  return (
    <div>
      <h3>firstName: {firstName}</h3>
      <h4>lastNmae: {lastNmae}</h4>
      <h4>contact {contact}</h4>
    </div>
  )
}

export default Employers