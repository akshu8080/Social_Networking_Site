import React, { useState } from 'react';  
import { FaThumbsUp, FaComment, FaShare } from 'react-icons/fa6';

const Post = ({ user, content }) => {
  
  const [isLiked, setIsLiked] = useState(false);  
  const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 100));  


  const handleLikeClick = () => {
     
    setIsLiked(!isLiked);
     setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-4">
      <div className="flex items-center mb-4">
        <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full mr-4" />


        <div>
          <p className="font-bold">{user.name}</p>
          <p className="text-sm text-gray-500">{user.time}</p>
        </div>
      </div>
      <p className="mb-4">{content.text}</p>
      {content.image && <img src={content.image} alt="Post content" className="rounded-lg w-full" />}
      <hr className="my-3" />
      <div className="flex justify-around">
        
           
           <button
          onClick={handleLikeClick}  
          className={`flex items-center space-x-2 hover:text-blue-600 focus:outline-none ${isLiked ? 'text-blue-600' : 'text-gray-600'}`}
        >
          <FaThumbsUp />
          <span>{likeCount} Likes</span>
        </button>



        <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600">
          <FaComment /> <span>Comment</span>
        </button>

        <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600">
          <FaShare /> <span>Share</span>
        </button>
      </div>
    </div>
  );
};

export default Post;