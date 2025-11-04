import React from 'react'

function SchoolInfo(props) {
  return (
    <>
    <h1>Knowlegde School</h1>
    <h1>Name:{props.location}</h1>
    <h1>Motto:{props.motto}</h1>
    <h1>P.O box:{props.box}</h1>
    </>
  )
}

export default SchoolInfo