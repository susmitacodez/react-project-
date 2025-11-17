import gone from '../../assets/images/gone.png'
function Footer (){
    return(
        <>
           
           <footer className='pt-[150px] pb-[50px]'>
            <div className="container">
            <div className="flex gap-[131px] ">
                <div className="w-[40%]">
                    <img src={gone} alt="" />
                    <p className='font-faru font-normal text-[16px] leading-[26px] text-[#7B7B7B] pt-[30px] '>I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                </div>
                <div className="w-[15%]">
                    <div className="text">
                        <h2 className='font-faru font-semibold text-[20px] text-[#151515] pb-[40px]'>About</h2>
                        <p><a href="" className='font-faru font-normal text-[16px] leading-[40px] text-[#7B7B7B]'>About Us</a></p>
                        <p><a href="" className='font-faru font-normal text-[16px] leading-[40px] text-[#7B7B7B]'>Features</a></p>
                        <p><a href="" className='font-faru font-normal text-[16px] leading-[40px] text-[#7B7B7B]'>News</a></p>
                        <p><a href="" className='font-faru font-normal text-[16px] leading-[40px] text-[#7B7B7B]'>Careers</a></p>
                    </div>
                </div>
<div className="w-[15%]">
                    <div className="text">
                        <h2 className='font-faru font-semibold text-[20px] text-[#151515] pb-[40px]'>Company</h2>
                        <p><a href="" className='font-faru font-normal text-[16px] leading-[40px] text-[#7B7B7B]'>Our Team</a></p>
                        <p><a href="" className='font-faru font-normal text-[16px] leading-[40px] text-[#7B7B7B]'>Partner With Us</a></p>
                        <p className='font-faru font-normal text-[16px] leading-[40px] text-[#7B7B7B]'>FAQ</p>
                        <p><a href="" className='font-faru font-normal text-[16px] leading-[40px] text-[#7B7B7B]'>Blog</a></p>
                    </div>
                </div>
                <div className="w-[15%]">
                    <div className="text">
                        <h2 className='font-faru font-semibold text-[20px] text-[#151515] pb-[40px]'>Support</h2>
                        <p><a href="" className='font-faru font-normal text-[16px] leading-[40px] text-[#7B7B7B]'>About</a></p>
                       <p><a href="" className='font-faru font-normal text-[16px] leading-[40px] text-[#7B7B7B]'>Support Center</a></p>
                        <p><a href="" className='font-faru font-normal text-[16px] leading-[40px] text-[#7B7B7B]'>Feedback</a></p>
                        <p><a href="" className='font-faru font-normal text-[16px] leading-[40px] text-[#7B7B7B]'>Contact Us</a></p>
                        <p><a href="" className='font-faru font-normal text-[16px] leading-[40px] text-[#7B7B7B]'>Accesbility</a></p>
                    </div>
                </div>
                <div className="w-[15%]">
                    <div className="text">
                        <h2 className='font-faru font-semibold text-[20px] text-[#151515] pb-[40px]'>Get in touch</h2>
                        <p><a href="" className='font-faru font-normal text-[16px] leading-[40px] text-[#7B7B7B]'>info@gmail.com</a></p>
                       <p><a href="" className='font-faru font-normal text-[16px] leading-[40px] text-[#7B7B7B]'>+88 0121 0212</a></p>
                        
                    </div>
                </div>
                </div>
            </div>
           </footer>

           <div className="container py-[33px] border-t border-[#E8E8E8]">
            <p className='font-faru font-normal text-[16px] leading-[26px] text-[#D0D0D0] text-center'>All credit goes to @agence.com</p>
           </div>
        </>
    )
}
export default Footer