import logo from '../../assets/images/logo.png'

function Navbar (){
    return(
        <>
            <nav className='absolute top-0 left-0 w-full z-1'>
                <div className="container">
                   <div className="nav-main flex justify-between py-15">
                   <div className="logo">
                    <a href=""><img src={logo} alt="" /></a>
                   </div>
                   <div className="menu">
                    <ul>
                        <li>
                            <a href="">Home</a>
                            <a href="">About</a>
                            <a href="">Service</a>
                            <a href="">Careers</a>
                            <a href="">Contact</a>
                        </li>
                    </ul>
                   </div>
                   <div className="nav-btn">
                    <a href="" className='text-[20px]  leading-[26px] text-white bg-[#6A4DF4] py-5 px-10 rounded-[10px]'>Contact</a>
                   </div>

                   </div>
                </div>
            </nav>
        </>
    )
    
}
export default Navbar