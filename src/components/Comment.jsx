import React from 'react'
import UserInfo from './UserInfo';
import InfoText from './InfoText'
import Card from './Card';

const Comment = ({ userInfo }) => {
    console.log(userInfo);

  return (
    <div className='comment'>
        <div className="userInfo">
            <UserInfo info={userInfo}/>

        </div>
        <InfoText text={userInfo}/>



    </div>
  );
};

export default Comment