import React from 'react';
import Post from '../components/Post';

const HomePage = () => {
  const posts = [
    { user: { name: 'Rohan Sharma', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', time: '2 hours ago' }, content: { text: 'Having a wonderful day at the beach!', image: 'https://picsum.photos/seed/picsum/600/400' } },


    { user: { name: 'Priya Patel', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026705d', time: '5 hours ago' }, content: { text: 'Just launched my new project. Check it out!' } },


  ];
  const trendingTopics = ['#ReactJS', '#DigitalIndia', '#WebDev', '#PaarshInfotech'];


  return (
    <div className="container mx-auto py-8 px-4 grid grid-cols-1 md:grid-cols-4 gap-6">
      <aside className="hidden md:block md:col-span-1"></aside>
      <main className="md:col-span-2">
        <div className="bg-blue-500 text-white p-6 rounded-lg shadow-lg mb-6 text-center">


          <h2 className="text-2xl font-bold">Featured posts or announcements.</h2>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md mb-6">

          <textarea className="w-full p-2 border rounded-md" rows="3" placeholder="What's on your mind?"></textarea>

          <div className="flex justify-end mt-2">

            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Post</button>

          </div>
        </div>
        <div>
          {posts.map((post, index) => <Post key={index} user={post.user} content={post.content} />)}


        </div>
      </main>

      <aside className="hidden md:block md:col-span-1">
        
        <div className="bg-white p-4 rounded-lg shadow-md">

          <h3 className="font-bold text-lg mb-4">Trending Topics</h3>
          <ul>


            {trendingTopics.map((topic, index) => (
              <li key={index} className="mb-2">
                <a href="#" className="text-blue-600 hover:underline">{topic}</a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
};

export default HomePage;