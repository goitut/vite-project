import React from 'react'

function Car({mycar}) {
  return (
    <div>
      <h1>{mycar.name}</h1>
      <p>Year: {mycar.year}</p>
      <p>Number: {mycar.number}</p>
    </div>
  )
}

export default Car