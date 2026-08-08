import React from 'react'
import './DescriptionBox.css'

const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
        <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">Description</div>
             <div className="descriptionbox-nav-box fade">Reviews</div>
        </div>
      <div className='descriptionbox-description'>
      <p>
       An e-commerce website is an online platform that faciitates the buying and selling of product or service over the internet. it serves as a virtual marketplace where businesses and
       individuals can showcase their product, interact with customers, and conduct transaction without the need for a physical presence. E-commerce websites have gained immense
       popularity due to their convenience,accessibilty,and the global reach they offer.
        </p>
         <p>
            E-commerce website typically display products or services along with detated description,images,prices,and only available variation(e.g,sizes,color). Each product usualy its own dedicated page with relevant information.
         </p>
      </div>

    
    </div>
  )
}

export default DescriptionBox