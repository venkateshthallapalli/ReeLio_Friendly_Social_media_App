import bgImage from "./bg.avif";
import logo from "./logo.png";
import group_users from "./group_users.webp";
import sample_cover from "./sample_cover.png";
import sample_profile from "./sample_profile.png";
import sponsored_img from "./sponsored_img.avif";
import {Home,MessageCircle,Search,UserIcon,Users} from 'lucide-react'


export const assets = {
  bgImage,
  logo,
  sample_cover,
  sample_profile,
  sponsored_img,
  group_users,
};

export const menuItemsData = [
  { to: '/', label: 'Feed', Icon: Home },
  { to: '/messages', label: 'Messages', Icon: MessageCircle },
  { to: '/connections', label: 'Connections', Icon: Users },
  { to: '/discover', label: 'Discover', Icon: Search },
  { to: '/profile', label: 'Profile', Icon: UserIcon },
];

export const dummyUserData = {
  "_id": "user_2ZdFoZib5lN_r614LgkONdD8WG32",
  "email": "admin@example.com",
  "full_name": "John Warren",
  "username": "john_warren",
  "bio": "🌎 Dreamer | 🧑‍🎓 Learner | 🚀 Doer\r\nExploring life one step at a time.\r\n✨ Staying curious. Creating with purpose.",
  "profile_picture": "sample_profile",
  "cover_photo": "sample_cover",
  "location": "New York, NY",
  "followers":["user_2","user_3"],
  "following":["user_2","user_3"],
  "connections":["user_2","user_3"],
  "posts":[],
  "is_verified":true,
  "createdAt":"2025-07-09T09:26:59.231z",
  "updatedAt":"2025-07-21T06:56:50.017z",
  
}

const dummyUser3Data={
  ...dummyUserData,
  _id:"user_3",
  username:"venkatesh",
  full_name:"venkatesh thallapalli",
  profile_picture:"C:\Users\tallapalli venkatesh\Desktop\project\linkedin dp.jpg",
}

export const dummyStoriesData=[
     {
  "_id": "68833d466e4b42b685068860",
  "user": dummyUserData, // Likely a reference to the user data object from the previous query
  "content": "📌 This isn't the story I wanted to tell... not yet. But if you're reading this, know that something interesting is in motion 🌀. The next post will make more sense 🧩.",
  "media_url": "", // Empty, as the content is text
  "media_type": "text",
  "background_color": "#4f46e5",
  "createdAt": "2025-07-25T08:16:06.958Z",
  "updatedAt": "2025-07-25T08:16:06.958Z",
     },
     {
  "_id": "688340046e4b42b685068a73",
  "user": dummyUserData,
  "content": "", // Content field is empty (or not visible) for this post
  "media_url": "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg",
  "media_type": "image",
  "background_color":"#4f46e5",
  "createdAt": "2025-07-25T08:27:48.134Z",
  "updatedAt": "2025-07-25T08:27:48.134Z",
  // ... (The rest of the fields like createdAt, etc., are cut off)
},

{
  "_id": "688340046e4b42b685068a5e",
  "user": dummyUserData,
  "content": "", // Content field is empty (or not visible) for this post
  "media_url": "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg",
  "media_type": "image",
  "background_color":"#4f46e5",
  "createdAt": "2025-07-25T08:27:48.134Z",
  "updatedAt": "2025-07-25T08:27:48.134Z",
  // ... (The rest of the fields like createdAt, etc., are cut off)
},
]



