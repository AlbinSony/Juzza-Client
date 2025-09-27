import { BsArrowClockwise } from 'react-icons/bs'
import { IoCartOutline } from 'react-icons/io5'
import { RiSecurePaymentLine } from 'react-icons/ri'
import { ImCancelCircle } from 'react-icons/im'
import { TfiCup } from 'react-icons/tfi'
import { Link } from 'react-router-dom'

export default function Banner ({ className }) {
  return (
    <>
      <div className={`w-full ${className || ''}`}>
        <div className='container-x mx-auto'>
          <div className='main-wrapper w-full'>
            <div className='banner-card xl:flex xl:space-x-[30px] xl:h-[630px]  mb-[30px]'>
              <div
                data-aos='fade-right'
                className='xl:w-[740px] w-full h-full overflow-hidden'
              >
                <Link to='#'>
                  <picture>
                    <source
                      media='(min-width:1025px)'
                      srcSet={`${
                        import.meta.env.VITE_PUBLIC_URL
                      }/assets/images/banners/homeBanner.jpg`}
                    />
                    <img
                      src={`${
                        import.meta.env.VITE_PUBLIC_URL
                      }/assets/images/banners/homeBanner.jpg`}
                      alt=''
                      className='w-full max-w-full h-auto object-contain'
                    />
                  </picture>
                </Link>
              </div>
              <div
                data-aos='fade-left'
                className='flex-1 flex xl:flex-col flex-row  xl:space-y-[30px] h-full'
              >
                <div className='w-full xl:h-1/2'>
                  <Link to='#'>
                    <img
                      src={`${
                        import.meta.env.VITE_PUBLIC_URL
                      }/assets/images/banners/banner2.jpg`}
                      alt=''
                      className='w-full h-full object-'
                    />
                  </Link>
                </div>
                <div className='w-full xl:h-1/2'>
                  <Link to='#'>
                    <img
                      src={`${
                        import.meta.env.VITE_PUBLIC_URL
                      }/assets/images/banners/banner3.jpg
                        `}
                      alt=''
                      className='w-full h-full object-'
                    />
                  </Link>
                </div>
              </div>
            </div>
            <div
              data-aos='fade-up'
              className='best-services w-full bg-white flex flex-col space-y-10 lg:space-y-0 lg:flex-row lg:justify-between lg:items-center lg:h-[110px] px-10 lg:py-0 py-10'
            >
              <div className='item'>
                <div className='flex space-x-5 items-center'>
                  <div>
                    <span>
                      <IoCartOutline size={48} className='text-primaryColor' />
                    </span>
                  </div>
                  <div>
                    <p className='text-black text-[15px] font-700 tracking-wide mb-1'>
                      Free Shipping
                    </p>
                    <p className='text-sm text-qgray'>
                      Available on all orders
                    </p>
                  </div>
                </div>
              </div>
              <div className='item'>
                <div className='flex space-x-5 items-center'>
                  <div>
                    <span>
                      <ImCancelCircle size={48} className='text-primaryColor' />
                    </span>
                  </div>
                  <div>
                    <p className='text-black text-[15px] font-700 tracking-wide mb-1'>
                      Free Cancelation
                    </p>
                    <p className='text-sm text-qgray'>Get Free Cancelation</p>
                  </div>
                </div>
              </div>
              <div className='item'>
                <div className='flex space-x-5 items-center'>
                  <div>
                    <span>
                      <RiSecurePaymentLine
                        size={48}
                        className='text-primaryColor'
                      />
                    </span>
                  </div>
                  <div>
                    <p className='text-black text-[15px] font-700 tracking-wide mb-1'>
                      Secure Payment
                    </p>
                    <p className='text-sm text-qgray'>
                      100% Secure Online Payment
                    </p>
                  </div>
                </div>
              </div>
              <div className='item'>
                <div className='flex space-x-5 items-center'>
                  <div>
                    <span>
                      <TfiCup size={48} className='text-primaryColor' />
                    </span>
                  </div>
                  <div>
                    <p className='text-black text-[15px] font-700 tracking-wide mb-1'>
                      Best Quality
                    </p>
                    <p className='text-sm text-qgray'>
                      Original Product Guarenteed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
