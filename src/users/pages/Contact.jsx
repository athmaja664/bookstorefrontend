import React from 'react'
import Header from '../components/Header'
import BookStoreFooter from '../../components/BookStoreFooter'


function Contact() {
  
  return (
    <>
    <div>
    <Header/>
    <h1 className='text-center font-bold text-2xl pt-5'>Contacts</h1>
    <p className='text-justify p-10'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestiae quod architecto voluptates. Omnis saepe accusantium nihil quae fugit incidunt aspernatur maiores, similique, temporibus officiis amet. Dicta veniam neque beatae cumque.
    Eveniet corrupti obcaecati ab explicabo iste dignissimos accusamus doloremque deserunt temporibus laudantium. Obcaecati odit voluptate, suscipit veritatis dolores ducimus aliquam. Eum nam possimus ex voluptates delectus quasi voluptate ut modi!</p>
    <div className='flex'>
      <div className='w-1/2'>
    <h1 className='text-center font-semibold text-2xl pt-5'>📍Location</h1>
    <p className='pt-3 text-center'>New York,USA</p>
    </div>
     <div className='w-1/2'>
    <h1 className='text-center font-semibold text-2xl pt-5'>📞 Phone</h1>
    <p className='pt-3 text-center'>9061871419</p>
    </div>
     <div className='w-1/2'>
    <h1 className='text-center font-semibold text-2xl pt-5'>📩 Email</h1>
    <p className='pt-3 text-center'>info@gmail.com</p>
    </div>
    </div>
    <div className='flex'>
     <div className='w-1/2'>
    <h1 className='ps-7 font-semibold text-2xl pt-25'>Contact us</h1>
    
    <form className="space-y-7 ps-7 pt-5">
      <input
        type="text"
        placeholder="Your Name"
        className="w-full p-2 border rounded"
      />
      <input
        type="email"
        placeholder="Your Email"
        className="w-full p-2 border rounded"
      />
      <textarea
        placeholder="Your Message"
        className="w-full p-2 border rounded"
      />
      <button style={{ backgroundColor: "#1f2438ff"  }}
        type="submit"
        className="bg-blue-700 text-white px-4 py-2 rounded"
      >
        Send
      </button>
    </form>
  
    </div>
     <div className='w-1/2 mt-15 ms-20 m-10'>
    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62865.55832720463!2d76.30948095113635!3d10.008813464705796!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080c8e94a07a07%3A0x49921cdfae82660!2sKakkanad%2C%20Kerala!5e0!3m2!1sen!2sin!4v1761191996955!5m2!1sen!2sin" width="600" height="450" style={{border:0}} allowFullscreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
    </div> 
    </div>
    </div>
    <BookStoreFooter/>
    </>
  )
}

export default Contact
