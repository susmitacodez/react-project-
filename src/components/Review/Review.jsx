import pone from '../../assets/images/pone.png'
import meye from '../../assets/images/meye.png'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const PrevArrow = ({ onClick }) => (
    <div onClick={onClick} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 cursor-pointer">
        <i className="fa-solid fa-circle-chevron-left text-[#4756DF] text-[40px]"></i>
    </div>
);

const NextArrow = ({ onClick }) => (
    <div onClick={onClick} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 cursor-pointer">
        <i className="fa-solid fa-circle-chevron-right text-[#4756DF] text-[40px]"></i>
    </div>
);

function Review() {

    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        centerMode: true,
        prevArrow: <PrevArrow />,
        nextArrow: <NextArrow />
    };

    return (
        <>
            <section className='pt-[106px] pb-[227px]'>
                <div className="container">
                    <div className="head w-[609px] mx-auto text-center pb-[130px]">
                        <h2 className="font-inter text-[45px] text-[#151515] font-bold">Some Client Reviews</h2>
                        <p className="font-inter text-[16px] text-[#737373] font-normal leading-[26px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form.</p>
                    </div>
                    <div className='slide-main relative'>
                        <Slider {...settings}>
                            <div className="review-item py-[54px] px-[58px] rounded-[30px]">
                                <img src={pone} alt="" />
                                <p className="font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5 pt-5">I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                                <div className="flex gap-[5px] pb-[30px]">
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                </div>
                                <div className="flex gap-5 items-center">
                                    <div>
                                        <img src={meye} alt="" />
                                    </div>
                                    <div>
                                        <h3 className='font-inter font-semibold text-[20px] leading-[120%] text-[#232323]'>Eric Drake</h3>
                                        <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px]'>Digital Marketor</p>
                                    </div>

                                </div>
                            </div>
                            <div className="review-item py-[54px] px-[58px] rounded-[30px]">
                                <img src={pone} alt="" />
                                <p className="font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5 pt-5">I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                                <div className="flex gap-[5px] pb-[30px]">
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                </div>
                                <div className="flex gap-5 items-center">
                                    <div>
                                        <img src={meye} alt="" />
                                    </div>
                                    <div>
                                        <h3 className='font-inter font-semibold text-[20px] leading-[120%] text-[#232323]'>Imtiaz Molla</h3>
                                        <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px]'>Digital Marketor</p>
                                    </div>

                                </div>
                            </div>
                            <div className="review-item py-[54px] px-[58px] rounded-[30px]">
                                <img src={pone} alt="" />
                                <p className="font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5 pt-5">I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                                <div className="flex gap-[5px] pb-[30px]">
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                </div>
                                <div className="flex gap-5 items-center">
                                    <div>
                                        <img src={meye} alt="" />
                                    </div>
                                    <div>
                                        <h3 className='font-inter font-semibold text-[20px] leading-[120%] text-[#232323]'>Eric Drake</h3>
                                        <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px]'>Digital Marketor</p>
                                    </div>

                                </div>
                            </div>
                            <div className="review-item py-[54px] px-[58px] rounded-[30px]">
                                <img src={pone} alt="" />
                                <p className="font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5 pt-5">I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                                <div className="flex gap-[5px] pb-[30px]">
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                    <i class="fa-solid fa-star text-[#F9BD2C]"></i>
                                </div>
                                <div className="flex gap-5 items-center">
                                    <div>
                                        <img src={meye} alt="" />
                                    </div>
                                    <div>
                                        <h3 className='font-inter font-semibold text-[20px] leading-[120%] text-[#232323]'>Eric Drake</h3>
                                        <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px]'>Digital Marketor</p>
                                    </div>
                                </div>
                            </div>
                        </Slider>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Review