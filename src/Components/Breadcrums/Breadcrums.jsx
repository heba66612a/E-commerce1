//مسار التنقل 
import React from 'react'
import './Breadcrums.css'
import arrow_icon from '../Assets/breadcrum_arrow.png'

const Breadcrums = (props) => {
{/* بيعرض مسار  تنقل للصفحة من الصفحة الرئيسية لحد المنتج */ }
{/*وبيستخدم فئة المنتج واسمه اللي جاين في الـ props */}
    const {product} =props;
  return (
    <div className='breadcrum'>
        {/* يعني هنا الهوم بعدا سهم الشوب وبعدها سهم فئة المنتج وبعدها سهم اسم المنتج */}
        HOME <img src={arrow_icon} alt="" />  SHOP <img src={arrow_icon} alt="" /> {product.category} <img src={arrow_icon} alt="" /> {product.name}
        </div>
  )
}

export default Breadcrums