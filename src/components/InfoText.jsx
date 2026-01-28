import React from 'react'

const InfoText = ({ text }) => {
  return (
    <div>
        <div className="infoText">{text.text}</div>
        <div className="infoDate">{text.date.toString()}</div>
    </div>
  )
}

export default InfoText