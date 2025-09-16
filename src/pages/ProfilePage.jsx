 import Post from '../components/Post';
 import myPhoto from '../assets/my-photo.png';
  import pranavP from '../assets/pranav.jpg';
  import shraddha from '../assets/shr.jpg';



const ProfilePage = () => {
    const user = { name: 'Akshay Hole', username: '@akshay', bio: 'Backend Developer | Spring Enthusiast', coverPhoto: 'https://picsum.photos/id/1018/1200/400', profilePicture:myPhoto };
    const friends = [ { name: 'Pranav Bankar', avatar: pranavP }, { name: 'Shraddha G', avatar: shraddha }, { name: 'Vikram Singh', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026707d' }];
    const userPosts = [ { user: { name: user.name, avatar: user.profilePicture, time: '1 day ago' }, content: { text: 'Loving the new React features!' } }, { user: { name: user.name, avatar: user.profilePicture, time: '3 days ago' }, content: { text: 'Colors of the world', image: 'https://picsum.photos/seed/dev/600/400' } }];

    return (
        <div className="container mx-auto py-8 px-4">
            <div className="bg-white rounded-lg shadow-md mb-6">
                <div className="h-48 bg-gray-300 rounded-t-lg bg-cover bg-center" style={{ backgroundImage: `url(${user.coverPhoto})` }}>


                </div>

                <div className="p-4 flex flex-col sm:flex-row items-center sm:items-end -mt-16 sm:-mt-12">
            <img src={user.profilePicture} alt="Profile" className="w-32 h-32 rounded-full border-4 border-white" />


                    <div className="sm:ml-4 mt-4 sm:mt-0 text-center sm:text-left">
                        <h1 className="text-2xl font-bold">{user.name}</h1>

                        <p className="text-gray-600">{user.username}</p>

                        <p className="text-gray-700 mt-2">{user.bio}</p>
                    </div>


                    <button className="mt-4 sm:mt-0 sm:ml-auto bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
                        Edit Profile
                    </button>

                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                    <div className="bg-white p-4 rounded-lg shadow-md">

                        <h3 className="font-bold text-lg mb-4">Friends</h3>

                        <div className="grid grid-cols-3 gap-2">

                            {friends.map((friend, index) => (
                                <div key={index} className="text-center">
                                    
                                    <img src={friend.avatar} alt={friend.name} className="w-16 h-16 rounded-md mx-auto" />
                                    <p className="text-sm mt-1">{friend.name}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="md:col-span-2">
                    <h3 className="font-bold text-lg mb-4">Posts</h3>
                    {userPosts.map((post, index) => (<Post key={index} user={post.user} content={post.content} />))}
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;