import { useState } from "react";

function Contact (){
     const [formdata, setFormdata] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
     })
      
     const [error, setError] = useState({})
     
     const handleChange = (e) =>{
        const {name, value} = e.target
        setFormdata((prev) => ({...prev, [name]:value}))
     }

     const validate = ()=>{
        const newError = {}
        if (!formdata.name) newError.name = 'please enter your name'
        if (!formdata.email) newError.email = 'please enter your email'
        if (!formdata.phone) newError.phone = 'please enter your phone'
         const regex = /^(?=.[a-z])(?=.[A-Z])(?=.\d)(?=.[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~])[A-Za-z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]{8,}$/
        if (!formdata.password) newError.password = 'please enter your password'
        else if(!regex.test(formdata.password)) newError.password = 'password must have uppercase lowercase  number symbol and 8 min character'
        setError(newError);
        return Object.keys(newError).length === 0
     }


    const handleSubmit = (e)=>{
        e.preventDefault()
        if (validate()){
            alert('submited')
        } 
    }

    
     
    return (
        <>
          <section className="bg-[#F3F3F3] py-[150px]">
            <div className="container">
            <div className="flex items-center gap-[146px]">
                <div className="w-1/2">
                    <div className="contact-text">
                        <h2 className="font-faru font-bold text-[45px] text-[#151515] pr-[137px]">We Do design, Code & Development</h2>
                        <p className="font-faru font-normal text-[16px] leading-[26px] text-[#7B7B7B] pr-[98px] pt-[20px] pb-[10px]">I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                        <p className="font-faru font-normal text-[16px] leading-[26px] text-[#737373] pr-[98px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form.</p>
                    </div>
                </div>



                <div className="w-1/2">
                    <form onSubmit={handleSubmit} className="bg-[#FFFFFF] rounded-[20px] py-[61px] px-[43px]">
                        <h2 className="font-faru font-bold text-[30px] text-[#151515] pb-[30px] text-center">Get a free quote now</h2>
                        <div className="mb-5">
                            <label className="font-faru font-medium text-[16px] leading-[26px]">Name</label>
                        <input name="name" onChange={handleChange} type="text" placeholder="Enter your name" className="w-full text-[#D0D0D0] bg-[#E8E8E8] py-[19px] ps-[23px] rounded-[10px] mt-[10px] outline-0 border-[#E8E8E8] border-1  focus:text-black" />
                        {error.name && <strong className="text-red-500">{error.name}</strong>}
                        </div>
                         <div className="mb-5">
                            <label className="font-faru font-medium text-[16px] leading-[26px]">Email</label>
                        <input name="email"  onChange={handleChange} type="email" placeholder="Enter your email" className="w-full text-[#D0D0D0] bg-[#E8E8E8] py-[19px] ps-[23px] rounded-[10px] mt-[10px] outline-0 border-[#E8E8E8] border-1 focus:text-black" />
                         {error.email && <strong className="text-red-500">{error.email}</strong>}
                        </div>
                         <div className="mb-5">
                            <label className="font-faru font-medium text-[16px] leading-[26px]">Phone</label>
                        <input name="phone"  onChange={handleChange} type="text" placeholder="Enter your phone" className="w-full text-[#D0D0D0] bg-[#E8E8E8] py-[19px] ps-[23px] rounded-[10px] mt-[10px] outline-0 border-[#E8E8E8] border-1 focus:text-black" />
                         {error.phone && <strong className="text-red-500">{error.phone}</strong>}
                        </div>
                        <div className="mb-5">
                            <label className="font-faru font-medium text-[16px] leading-[26px]">Password</label>
                        <input name="password"  onChange={handleChange} type="password" placeholder="Enter your Password" className="w-full text-[#D0D0D0] bg-[#E8E8E8] py-[19px] ps-[23px] rounded-[10px] mt-[10px] outline-0 border-[#E8E8E8] border-1 focus:text-black"  />
                         {error.password && <strong className="text-red-500">{error.password}</strong>}
                        </div>
                        <div className="mt-[30px]">
                            <button className="font-faru font-bold text-[20px] leading-[26px] text-[#FFFF] bg-[#6A4DF4] py-[19px] rounded-[10px] w-full ">Get Pricing Now</button>
                        </div>
                    </form>
                </div>
                </div>
            </div>
          </section>
        </>
    )
}
export default Contact;