import vector1 from '../../assets/images/Vector1.png'
import vector2 from '../../assets/images/Vector2.png'
import vector3 from '../../assets/images/Vector3.png'
import vector4 from '../../assets/images/Vector4.png'
import vector5 from '../../assets/images/Vector5.png'
import vector6 from '../../assets/images/Vector6.png'


function Service (){
    return(
        <>
          <section className="pb-[149px]">
            <div className="container">
            <div className="heading-name w-[620px] m-auto text-center">
                <h2 className="font-faru font-bold text-[45px] text-[#151515] pb-[20px]">Our Provided Services</h2>
                <p className="font-faru font-normal text-[16px] leading-[26px] text-[#151515] pb-[50px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form.</p>
            </div>
            <div className="grid grid-cols-3 gap-6">
              <div className="item-one pt-[80px] pb-[47px] px-[49px] text-center hover:shadow-service rounded-[20px]">
                  <img className='m-auto' src={vector1} alt="" />
                <h3 className='font-faru font-bold text-[25px] text-[#151515] pt-[40px] pb-[20px]'>Web Design</h3>
                <p className="font-faru font-normal text-[16px] leading-[26px] text-[#151515] pb-[50px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
              </div>
              <div className="item-one pt-[80px] pb-[47px] px-[49px] text-center hover:shadow-service rounded-[20px]">
                  <img className='m-auto' src={vector2} alt="" />
                <h3 className='font-faru font-bold text-[25px] text-[#151515] pt-[40px] pb-[20px]'>UI/UX Design</h3>
                <p className="font-faru font-normal text-[16px] leading-[26px] text-[#151515] pb-[50px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
              </div>
              <div className="item-one pt-[80px] pb-[47px] px-[49px] text-center hover:shadow-service rounded-[20px]">
                  <img className='m-auto' src={vector3} alt="" />
                <h3 className='font-faru font-bold text-[25px] text-[#151515] pt-[40px] pb-[20px]'>Web Development</h3>
                <p className="font-faru font-normal text-[16px] leading-[26px] text-[#151515] pb-[50px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
              </div>
              <div className="item-one pt-[80px] pb-[47px] px-[49px] text-center hover:shadow-service rounded-[20px]">
                  <img className='m-auto' src={vector4} alt="" />
                <h3 className='font-faru font-bold text-[25px] text-[#151515] pt-[40px] pb-[20px]'>Motion Graphics</h3>
                <p className="font-faru font-normal text-[16px] leading-[26px] text-[#151515] pb-[50px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
              </div>
              <div className="item-one pt-[80px] pb-[47px] px-[49px] text-center hover:shadow-service rounded-[20px]">
                  <img className='m-auto' src={vector5} alt="" />
                <h3 className='font-faru font-bold text-[25px] text-[#151515] pt-[40px] pb-[20px]'>3D Animation</h3>
                <p className="font-faru font-normal text-[16px] leading-[26px] text-[#151515] pb-[50px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
              </div>
              <div className="item-one pt-[80px] pb-[47px] px-[49px] text-center hover:shadow-service rounded-[20px]">
                  <img className='m-auto' src={vector6} alt="" />
                <h3 className='font-faru font-bold text-[25px] text-[#151515] pt-[40px] pb-[20px]'>Digital Marketing</h3>
                <p className="font-faru font-normal text-[16px] leading-[26px] text-[#151515] pb-[50px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
              </div>
            </div>
          </div>
          </section>
        </>
    )
}
export default Service