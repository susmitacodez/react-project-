import banner from '../../assets/images/banner.jpg'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";


function Banner(){
     var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,

  };
    return(
        <>
           <section className='relative'>
            <img className='w-full' src={banner} alt="" />
            <div className="absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.6)]">
            <div className="text w-[950px] absolute top-[50%] left-[50%] -translate-x-6/12 -translate-y-6/12 mx-auto">
            <Slider {...settings}>
               <div className="text-item text-center mb-5">
                 <h3 className='font-bold text-[75px] leading-[120%] font-faru text-[#fff]'>We Help brands with high quality services</h3>
                <p className='font-normal font-faru text-[16px] leading-[26px] text-[#fff] px-[155px] pt-[51px] pb-[55px]'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                <a className='text-[20px]  leading-[26px] text-white bg-[#6A4DF4] py-5 px-10 rounded-[10px]' href="">Get Started</a>
               </div>
               <div className="text-item text-center">
                 <h3 className='font-bold text-[75px] leading-[120%] font-faru text-[#fff]'>We Help brands with high quality services</h3>
                <p className='font-normal font-faru text-[16px] leading-[26px] text-[#fff] px-[155px] pt-[51px] pb-[55px]'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                <a className='text-[20px]  leading-[26px] text-white bg-[#6A4DF4] py-5 px-10 rounded-[10px]' href="">Get Started</a>
               </div>
               <div className="text-item text-center">
                 <h3 className='font-bold text-[75px] leading-[120%] font-faru text-[#fff]'>We Help brands with high quality services</h3>
                <p className='font-normal font-faru text-[16px] leading-[26px] text-[#fff] px-[155px] pt-[51px] pb-[55px]'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                <a className='text-[20px]  leading-[26px] text-white bg-[#6A4DF4] py-5 px-10 rounded-[10px]' href="">Get Started</a>
               </div>
               </Slider>
            </div>
            </div>
           </section>
        </>
    )
}
export default Banner