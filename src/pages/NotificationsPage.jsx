import React from 'react';
import { FaThumbsUp, FaComment, FaUserPlus } from 'react-icons/fa6';

const Notification = ({ icon, text }) => (
    <li className="flex items-center p-3 border-b hover:bg-gray-50">
        <span className="mr-4 text-blue-500">{icon}</span>
        <span>{text}</span>
    </li>
);

const NotificationsPage = () => {
  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-4">Notifications</h1>


        <div className="bg-white rounded-lg shadow-md">
     <ul>
          <Notification icon={<FaThumbsUp />} text={<><strong>Rohan Sharma</strong> liked your post.</>} />


        <Notification icon={<FaComment />} text={<><strong>Priya Patel</strong> commented on your photo.</>} />

              <Notification icon={<FaUserPlus />} text={<><strong>Vikram Singh</strong> sent you a friend request.</>} />

        </ul>
      </div>
    </div>
  );
};

export default NotificationsPage;