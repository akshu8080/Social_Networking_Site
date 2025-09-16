import React from 'react';

const MessagesPage = () => {
  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-4">Messages</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">

           <p className="mb-2">List of conversations with friends.</p>
        <p className="mb-2">Functionality to send and receive messages.</p>
         <p>Option for group chats.</p>


        <div className="mt-6 border-t pt-6">
            <h3 className="text-xl font-semibold">Chat Window Placeholder</h3>
            <div className="mt-4 p-4 border rounded-md h-64 bg-gray-50 flex flex-col justify-end">

                <p className="text-gray-500">Message history would appear here...</p>


            </div>
            <div className="mt-4 flex">
                <input type="text" placeholder="Type a message..." className="flex-grow border rounded-l-md p-2" />

                
                <button className="bg-blue-600 text-white px-4 py-2 rounded-r-md">Send</button>


            </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;