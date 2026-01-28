import React from 'react'

const UserInfo = ({ info }) => {
  return (
    <div>
        <img className='avatar' src={info.avatar} alt={info.alt} />
        <div className="userInfoName">{info.name}</div>
    </div>
  )
}

export default UserInfo