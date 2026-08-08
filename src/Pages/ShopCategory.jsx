//صفحة المنتجات
//بتستخدم ـ Context
//علشان يجيب كل المنتجات ويعرض بس اللي فئتها مطابقة للفئة المطلوبة
import React, { useContext } from 'react'
import './CSS/ShopCategory.css'
import { ShopContext } from '../Context/ShopContext'
import dropdown_icon from '../Components/Assets/dropdown_icon.png'
import Item from '../Components/Item/Item'

const ShopCategory = (props) => {
  const {all_product} = useContext(ShopContext)      //هنا استخدمت ال usecontext
  return (
   <div className="shop-category">
    {/* هنا هستعدي الصور اللي انا حطاها في app.js */}
    <img   className='shopcategory-banner'  src={props.banner} alt="" />  
    <div className="shopcategory-indexSort">
      <p>
        <span>Showing 1-12</span> out of 36 products
      </p>
      <div className="shopcategory-sort">
        Sort by <img src={dropdown_icon } alt="" />
      </div>
      </div>   
       

     {/*      بستخدم ماب عشان يلف على كل منتج مو جود في all_product 
       كل مرة يشوف منتج يقارن فئته بالفئة اللي الصفحة طالبة عرضها لو الفئتين متطابقين 
                يرجع كومبوننت item ويعرض بيانات المنتج 
                    ولو مش متطابقين بيرجع null*/}
       <div className="shopcategory-products">
        {all_product.map((item,i)=>{
          if (props.category===item.category){
           return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price}  old_price={item.old_price} />
          }
       else {
        return null;
       }
        })}
       </div>
       
       <div className="shopcategory-loadmore">
        Explore More
       </div>
   </div>
  )
}

export default ShopCategory