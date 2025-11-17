import one from '../../assets/images/one.jpg'
import two from '../../assets/images/two.png'
import three from '../../assets/images/three.png'
import four from '../../assets/images/four.png'
import five from '../../assets/images/five.png'
import six from '../../assets/images/six.png'
function Work (){
    return(
        <>
          <section className="bg-[#F3F3F3] pb-[150px]">
            <div className="container">
                <div className="heading-name w-[620px] m-auto text-center pt-[150px]">
                <h2 className="font-faru font-bold text-[45px] text-[#151515] pb-[20px] ">Our Provided Services</h2>
                <p className="font-faru font-normal text-[16px] leading-[26px] text-[#151515] pb-[106px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form.</p>
            </div>
            <div className="grid grid-cols-3 gap-6">
            <div className="img-item bg-[#FFF] rounded-[20px]">
                <img className='rounded-[20px] w-full' src={one} alt="" />
                <div className="text-item1 text-center py-[30px] px-[42px]">
                    <h3 className='font-faru font-bold text-[20px] text-[#151515] '>Task Management App</h3>
                    <p className='font-faru font-normal text-[16px] leading-[26px] text-[#737373] pt-[10px]'>This is a task management application that can help you be more </p>
                </div>
            </div>
            <div className="img-item bg-[#FFF] rounded-[20px] ">
                <img className='rounded-[20px] w-full' src={two} alt="" />
                <div className="text-item1 text-center py-[30px] px-[42px]">
                    <h3 className='font-faru font-bold text-[20px] text-[#151515] '>Saas Landing Page Design</h3>
                    <p className='font-faru font-normal text-[16px] leading-[26px] text-[#737373] pt-[10px]'>This is a task management application that can help you be more </p>
                </div>
            </div>
            <div className="img-item bg-[#FFF] rounded-[20px] ">
                <img className='rounded-[20px] w-full' src={three} alt="" />
                <div className="text-item1 text-center py-[30px] px-[42px]">
                    <h3 className='font-faru font-bold text-[20px] text-[#151515] '>App Design</h3>
                    <p className='font-faru font-normal text-[16px] leading-[26px] text-[#737373] pt-[10px]'>This is a task management application that can help you be more </p>
                </div>
            </div>
            <div className="img-item bg-[#FFF] rounded-[20px] ">
                <img className='rounded-[20px] w-full' src={four} alt="" />
                <div className="text-item1 text-center py-[30px] px-[42px]">
                    <h3 className='font-faru font-bold text-[20px] text-[#151515] '>Landing Page Design</h3>
                    <p className='font-faru font-normal text-[16px] leading-[26px] text-[#737373] pt-[10px]'>This is a task management application that can help you be more </p>
                </div>
            </div>
            <div className="img-item bg-[#FFF] rounded-[20px] ">
                <img className='rounded-[20px] w-full' src={five} alt="" />
                <div className="text-item1 text-center py-[30px] px-[42px]">
                    <h3 className='font-faru font-bold text-[20px] text-[#151515] '>Dashboard Design</h3>
                    <p className='font-faru font-normal text-[16px] leading-[26px] text-[#737373] pt-[10px]'>This is a task management application that can help you be more </p>
                </div>
            </div>
            <div className="img-item bg-[#FFF] rounded-[20px] ">
                <img className='rounded-[20px] w-full' src={six} alt="" />
                <div className="text-item1 text-center py-[30px] px-[42px]">
                    <h3 className='font-faru font-bold text-[20px] text-[#151515] '>Web App Design</h3>
                    <p className='font-faru font-normal text-[16px] leading-[26px] text-[#737373] pt-[10px]'>This is a task management application that can help you be more </p>
                </div>
            </div>
            

            </div>
            </div>
          </section>
        </>
    )
}
export default Work;