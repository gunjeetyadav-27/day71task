import React from 'react'

import Card from '../components/Card.jsx'

const App = () => {
 
   const users = [
  {
    profileImg: "https://randomuser.me/api/portraits/men/11.jpg",
    bgImg: "https://images.unsplash.com/photo-1503264116251-35a269479413",
    name: "Rahul Sharma",
    likesCt: 1250,
    postsCt: 45,
    viewsCt: 18200,
    desc: "Frontend Developer | React Lover"
  },
  {
    profileImg: "https://randomuser.me/api/portraits/women/12.jpg",
    bgImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    name: "Priya Verma",
    likesCt: 980,
    postsCt: 32,
    viewsCt: 14500,
    desc: "UI/UX Designer | Creative Mind"
  },
  {
    profileImg: "https://randomuser.me/api/portraits/men/13.jpg",
    bgImg: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    name: "Aman Singh",
    likesCt: 2100,
    postsCt: 60,
    viewsCt: 25600,
    desc: "Full Stack Developer | MERN"
  },
  {
    profileImg: "https://randomuser.me/api/portraits/women/14.jpg",
    bgImg: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    name: "Neha Gupta",
    likesCt: 760,
    postsCt: 28,
    viewsCt: 11200,
    desc: "Content Creator | Blogger"
  },
  {
    profileImg: "https://randomuser.me/api/portraits/men/15.jpg",
    bgImg: "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
    name: "Rohit Yadav",
    likesCt: 1890,
    postsCt: 51,
    viewsCt: 22100,
    desc: "Tech Enthusiast | Coder"
  },
  {
    profileImg: "https://randomuser.me/api/portraits/women/16.jpg",
    bgImg: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    name: "Kavya Mehta",
    likesCt: 1340,
    postsCt: 40,
    viewsCt: 19800,
    desc: "Digital Marketer | SEO Expert"
  },
  {
    profileImg: "https://randomuser.me/api/portraits/men/17.jpg",
    bgImg: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    name: "Arjun Patel",
    likesCt: 2200,
    postsCt: 70,
    viewsCt: 28900,
    desc: "Startup Founder | Hustler"
  },
  {
    profileImg: "https://randomuser.me/api/portraits/women/18.jpg",
    bgImg: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    name: "Sneha Joshi",
    likesCt: 890,
    postsCt: 25,
    viewsCt: 10400,
    desc: "Lifestyle Vlogger | YouTuber"
  },
  {
    profileImg: "https://randomuser.me/api/portraits/men/19.jpg",
    bgImg: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    name: "Vikram Rana",
    likesCt: 17,
    postsCt: 25,
    viewsCt: 10400,
    desc: "Lifestyle Vlogger | YouTuber"

  }];


 return(
    <div>
      <div className="cards">
      {users.map(function (user){
          return (
         <Card bgImg={user.bgImg} img={user.profileImg} name={user.name}  description={user.desc} likesct={user.likesCt} postsct={user.postsCt} viewsct={user.viewsCt} />
          )
      })}
      </div>
    </div>


  
    )
}

export default App
