import React from 'react'

const card = (props) => {
  return (
    <div className='card'>

      <div className="banner"   style={{
    backgroundImage: `url(${props.bgImg})`,
    backgroundSize: "cover",
    backgroundPosition: "center"
  }}>
        <img src={props.img} alt="" />
      </div>
       <div className="full">
     
       
          <h1>{props.name}</h1>
        <p>{props.description}</p>
        
        
     

      <div className="numbers">
        <div className="socials">
          <h2>{props.likesct}</h2>
          <h3>Likes</h3>
        </div>
        <div className="socials">
          <h2>{props.postsct}</h2>
          <h3>Posts</h3>
        </div>
        <div className="socials">
          <h2>{props.viewsct}</h2>
          <h3>Views</h3>
        </div>
      </div>

      <div className="icons">
        <h3><i class="ri-instagram-line"></i></h3>
        <h3><i class="ri-twitter-x-line"></i></h3>
        <h3><i class="ri-threads-line"></i></h3>
      </div>
      </div>

      

    </div>
  )
}

export default card
