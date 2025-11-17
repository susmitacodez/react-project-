import lone from '../../assets/images/lone.png'
import lthree from '../../assets/images/lthree.png'
import lfour from '../../assets/images/lfour.jpg'
function Agenc (){
    return(
        <>
             
             <section className="pb-[11px]">
                <div className="container">
                    <div className="agenc-heading text-center w-[802px] m-auto">
                        <h2 className="font-faru font-bold text-[45px] text-[#151515] pb-[20px] pt-[120px] px-[147px]">Why You Should Choose Agenc</h2>
                        <p className="font-faru font-normal text-[16px] leading-[26px] text-[#737373] pb-[130px]">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.</p>
                    </div>
                    <div className="flex items-center gap-[105px]">
                        <div className="w-[60%]">
                            <div className="agenc-main">
                            <div className="grid grid-cols-2 gap-x-[80px] gap-y-[95px]"> 
                                <div className="img-agenc">
                                    <img src={lone} alt="" />
                                    <h3 className='font-faru font-bold text-[25px] text-[#151515] pt-[20px] pb-[10px]'>Innovative Ideas</h3>
                                    <p className="font-faru font-normal text-[16px] leading-[26px] text-[#737373]">Because each project is different, we adapt to your business model.</p>
                                </div>
                                <div className="img-agenc">
                                    <img src={lone} alt="" />
                                    <h3 className='font-faru font-bold text-[25px] text-[#151515] pt-[20px] pb-[10px]'>Innovative Ideas</h3>
                                    <p className="font-faru font-normal text-[16px] leading-[26px] text-[#737373]">Because each project is different, we adapt to your business model.</p>
                                </div>
                                <div className="img-agenc">
                                    <img src={lthree} alt="" />
                                    <h3 className='font-faru font-bold text-[25px] text-[#151515] pt-[20px] pb-[10px]'>Dedicated Support</h3>
                                    <p className="font-faru font-normal text-[16px] leading-[26px] text-[#737373]">We provide 24/7 support for all our clients and serve them professionally.</p>
                                </div>
                                <div className="img-agenc">
                                    <img src={lthree} alt="" />
                                    <h3 className='font-faru font-bold text-[25px] text-[#151515] pt-[20px] pb-[10px]'>Dedicated Support</h3>
                                    <p className="font-faru font-normal text-[16px] leading-[26px] text-[#737373]">We provide 24/7 support for all our clients and serve them professionally.</p>
                                </div>
                            </div>
                            </div>
                        </div>
                        <div className="w-[40%]">
                            <div className="img">
                                <img className='w-full' src={lfour} alt="" />
                            </div>
                        </div>
                    </div>
                </div>
             </section>
        </>
    )
    
}
export default Agenc