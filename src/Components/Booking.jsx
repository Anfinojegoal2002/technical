import React from 'react'

const Booking = () => {
  return (
    <div>
       <div className='booking_content'> 
        
    <h1> Find Your Property at 66 Cents</h1>

    <h3>From Land to Living — We’ve Got You Covered.

</h3>
<div className='btn_part'>
    <button className='btn_buy'>buy</button>
    <button className='btn_rent'>rent</button>
    <button className='btn_commercial'>commercial</button>
     
</div>

<div className='booking'>
    <form action="" className='book_form'>
        <div className='places'>
        <input type="text" placeholder='Coimbatore'  className='place'/>
        <input type="text" placeholder='Landmark' className='landmark'/>
        <button className='search'>search</button>
          </div>
          
         <div className='check'>

            <div className='checks'>
               <div className='check-full'>
               <div>
  <label>
    <input type="checkbox" value="male" className='checkbox' />
       Fullhouse
  </label>

            </div>
         <label>
    <input type="checkbox" value="female" />
    Land/Plot
  </label>
            </div>
            </div>
            <div className='select'>
               <div className=''>
               <input type="text" placeholder='Select..' className='selects' />
               </div>
               <div>

              <input type="text"placeholder='Advanced' className='advanced'/>
              </div>
            </div>

            
         </div>
         <div>
     
         </div>
    </form>

    
</div>
       </div>
      
    </div>
  )
}

export default Booking
