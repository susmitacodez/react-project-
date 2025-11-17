import CountUp from 'react-countup';

function Brand (){
    return(
        <>
        <section className="pt-[171px] pb-[149px]">
            <div className="container bg-[#E0FFF9] py-[86px] ps-[50px] pe-[37px] rounded-[20px]">
                <div className="flex gap-[125px] items-center">
                    <div className="w-[30%]">
                        <h4 className="font-faru text-[25px] leading-[120%] text-[#6A4DF4] font-medium">Our Success</h4>
                        <h3 className="font-faru font-semibold text-[35px] text-[#151515] pt-[15px]">West cost Brand makers-Global Edge</h3>
                    </div>
                   <div className="w-[70%]">
                    <div className="flex justify-between">
                       <div className="text-one">
                         <h2 className="font-faru font-bold text-[50px] text-[#151515]"> <CountUp start={0} end={200} duration={3} />+</h2>
                        <p className="font-faru font-medium text-[20px] leading-[120%] text-[#737373]">Customer Satisfied</p>
                       </div>
                       <div className="text-two">
                         <h2 className="font-faru font-bold text-[50px] text-[#151515]"> <CountUp start={0} end={4.5} decimals={1} duration={3} /></h2>
                        <p className="font-faru font-medium text-[20px] leading-[120%] text-[#737373]">200+ Avg rating</p>
                       </div>
                       <div className="text-three">
                         <h2 className="font-faru font-bold text-[50px] text-[#151515]"> <CountUp start={0} end={351} duration={3} />+</h2>
                        <p className="font-faru font-medium text-[20px] leading-[120%] text-[#737373]">Project Delivered</p>
                       </div>
                    </div>
                    
                   </div>
                </div>
            </div>
        </section>

        </>
    )
}
export default Brand