import React, { useState, useEffect } from "react";
import hero from "../src/assets/images/hero copy.jpg"
import alu from "../src/assets/images/alu.jpg"
import well from "../src/assets/images/well.jpg"
import house from "../src/assets/images/house.jpg"
import project1 from "../src/assets/images/p11.jpg"  
import project2 from "../src/assets/images/p2.jpg"
import project3 from "../src/assets/images/p3.jpg"
import b from "../src/assets/images/b.jpg"
import b2 from "../src/assets/images/b2.jpg"
import b3 from "../src/assets/images/b3.jpg"
import image1 from "../src/assets/images/image1.jpg"
import image2 from "../src/assets/images/image3.jpg"
import image3 from "../src/assets/images/image2.jpg"
import sol from "../src/assets/images/sol.jpg"
import cert from "../src/assets/images/cert.jpg"
import exp from "../src/assets/images/exp.jpg"
import time from "../src/assets/images/time.jpg"
import star from "../src/assets/images/stars.jpg"
import medel from "../src/assets/images/medel.jpg"
import work from "../src/assets/images/work.jpg"
import smile from "../src/assets/images/smilee.jpg"
import people from "../src/assets/images/people.jpg"
import { FaCity, FaFlag, FaBuilding, FaDoorOpen, FaHammer, FaRuler } from "react-icons/fa"
import { FaHouseChimney } from "react-icons/fa6"
{/*import earth from "../src/assets/images/earth.jpg"*/}
{/*import rocket from "../src/assets/images/rocket.jpg"*/}
export default function App() {
  const navItems = ["Home", "About", "Services", "Contact"]; 
  const categories = ["All", "Glass Glazing", "Railing", "Aluminum Work"];
  const images = [image1, image2, image3];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000); // 3 sec per slide
    return () => clearInterval(interval);
  },
   []);

    const [selectedProject, setSelectedProject] = useState(null);
    const projects = [
    {
      id: 1,
      title: "Glass Glazing Project",
      img: project1,
      desc: "This commercial complex was transformed with a bold, full-glass front elevation. ",
    },
    {
      id: 2,
      title: "Stainless Steel Railing",
      img: project2,
      desc: "This luxury home staircase needed something that was both elegant and secure.",
    },
    {
      id: 3,
      title: "Sliding Aluminum Windows",
      img: project3,
      desc: "In this modern residential project, our team installed smooth-gliding aluminum sliding windows crafted from premium Hindalco frames.",
    },
  ];


  return (
    <>
    {/* Navbar*/}    
 <nav className='flex flex-col md:flex-row justify-between items-center px-4 md:px-20 py-4 fixed top-0 left-0 w-full z-50 bg-white'>    
        <h1 className='text-black font-bold text-xl'>KRISHIKA</h1>
        <div className='flex items-center gap-6 '>
     <ul className="flex justify-center space-x-6 text-gray-700 font-medium">
  {navItems.map((cat, i) => (
    <li
      key={i}
      className="cursor-pointer hover:text-blue-600 transition font-semibold"
    >
      {cat}
    </li>
  ))}
</ul>
   <button className='rounded flex bg-amber-300 shadow hover:bg-yellow-100 font-bold text-black px-4 py-2'>Need Help</button> 
 </div>      
</nav>

         {/*home */}

       <section className='relative h-[80vh] md:h-[120vh] flex flex-col md:flex-row justify-center items-center px-4 md:px-20'>
           <img className='w-full h-full object-cover absolute top-0 left-0' src={hero} alt="bg image" />
          <div className=' relative z-10 px-4 py-10'>
            <h2 className='text-2xl md:text-4xl text-center md:text-left mt-20 md:mt-32 text-cyan-400'>WELCOME TO KRISHIKA ALUMINIUM</h2>
            <p className='text-3xl  text-cyan-400  mt-4 font-extrabold'>Join for Quality Services.</p>
            <button className='rounded flex  bg-amber-300 shadow hover:bg-amber-100 text-black mt-4 px-4 py-4'>DISCOVER MORE</button>
            </div>
         </section>

           {/*about*/}
           <section className='justify-center items-center md:flex-row px-20 py-14 '>          
              <p className=' text-xl font-bold text-center text-red-600'>What We Offer</p>
              <h2 className=' text-4xl text-center font-bold mt-3 '>Premium Aluminum & Glass Fabrication Services</h2>
              <p className='text-xl text-center py-3'>From custom aluminum solutions to elegant glass partitions and ACP cladding — we deliver <br />reliable, modern designs tailored for lasting impact.
              </p>
             <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mt-10'>
                <div className='bg-blue-950 rounded-xl 10 py-14'>
                <FaBuilding className="text-4xl text-yellow-400 mx-auto" />
                <h2 className='text-yellow-400 font-bold text-center py-2'>Aluminum Fabrication</h2>
                <p className='text-white text-center'>Durable and modern aluminum doors, windows, and <br />
                  partitions for homes and offices.</p>
                
                </div>
                  <div className='bg-blue-950 rounded-xl px-4 py-14'>
                   <FaDoorOpen className="text-4xl text-yellow-400 mx-auto" />
                <h2 className='text-yellow-400 font-bold text-center py-2'>ACP & Glazing</h2>
                <p className='text-white text-center'>Expert ACP cladding and glazing work for a sleek,<br /> weather-resistant finish.</p>
                
                </div>
                 <div className='bg-blue-950 rounded-xl px-4 py-14'>
               <FaRuler className="text-4xl text-yellow-400 mx-auto" />
                <h2 className='text-yellow-400 font-bold text-center py-2'>Sliding Doors & Windows</h2>
                <p className='text-white text-center'>Smooth, space-saving sliding systems using premium- <br /> grade aluminum.</p>                
                </div>
                 <div className='bg-blue-950 rounded-xl px-4 py-14'>
                 <FaHammer className="text-4xl text-yellow-400 mx-auto" />
                <h2 className='text-yellow-400 font-bold text-center py-2'>Glass Cabins & Partitions</h2>
                <p className='text-white text-center'>Toughened glass installations for elegant office and cabin <br /> divisions.</p>                
                </div>
                <div className='bg-blue-950 rounded-xl px-4 py-14'>
                <FaCity className="text-4xl text-yellow-400 mx-auto" />
                <h2 className='text-yellow-400 font-bold text-center py-2'>Custom Design & Installation</h2>
                <p className='text-white text-center'>Tailor-made fabrication solutions to match your <br /> architectural vision.</p>                
                </div>
                 <div className='bg-blue-950 rounded-xl px-2 py-10'>
                 <FaCity className="text-4xl text-yellow-400 mx-auto" />             
                <h2 className='text-yellow-400 font-bold text-center py-2'>Steel Railing Work</h2>
                <p className='text-white text-center'>Sturdy and stylish steel railings crafted with precision and <br /> safety.</p>                
                </div>
                </div>
               </section>

               {/*our project*/}
               <section className="px-10 py-16 bg-gray-100">      
            <div className="text-center mb-10">
           <h2 className="text-3xl font-bold text-gray-800">Our Recent Project</h2>
           <p className="text-gray-600 mt-2">
               Explore some of our recent projects across various services.
         </p>
        </div>    
      <ul className="flex justify-center gap-6 mb-10 text-gray-700 font-medium">
  {categories.map((cat, i) => (
    <li
      key={i}
      className="cursor-pointer hover:text-blue-600 transition font-semibold">
      {cat}
    </li>
  ))}
</ul>    
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="relative group cursor-pointer rounded-2xl overflow-hidden shadow-lg">
            <img src={project.img}alt={project.title}className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"/>           
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
              <button onClick={() => setSelectedProject(project)} className="px-4 py-2 bg-white text-black font-semibold rounded-md" >View Details
              </button>
            </div>
          </div>
        ))}
      </div>    
      {selectedProject && (
        <div className="fixed inset-0 bg-white bg-opacity-60 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full grid md:grid-cols-2 gap-6 p-6 relative">
          <button onClick={() => setSelectedProject(null)}className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl" >
              ✕
            </button>         
            <img src={selectedProject.img}alt={selectedProject.title}className="w-full h-72 object-cover rounded-lg"/>            
            <div>
              <h3 className="text-2xl font-bold mb-4">
                {selectedProject.title}
              </h3>
              <p className="text-gray-600">{selectedProject.desc}</p>
            </div>
          </div>
        </div>
      )}
              </section>

    {/* Infrastructure */}
      <section className="px-10 py-10 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-12">Infrastructure</h2>
     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
         <div className="space-y-6 bg-blue-900 px-10 py-6">
          <h3 className="text-xl text-red-700  font-semibold">Our Value</h3>
          <h3 className="text-2xl text-white font-semibold">Our Vision</h3>
          <p className="text-white">
            Our vision is to become the leading provider of innovative and
            high-quality aluminum and glass fabrication solutions across India.
          </p>
          <p className="text-white">
            We aim to set new industry standards by combining modern design,
            precision engineering, and sustainable materials that stand the
            test of time.
          </p>
          <h3 className="text-2xl font-semibold text-white">Our Mission</h3>
          <p className="text-white">
            Our mission is to deliver exceptional aluminum fabrication and
            glazing services through expert craftsmanship, premium-grade
            materials, and a customer-first approach.
          </p>
          <p className="text-white">
            We are committed to executing every project with attention to
            detail, safety, and timely delivery.
          </p>
        </div>    
        <div className="w-full h-96 overflow-hidden rounded-lg relative">
          {images.map((img, index) => (
            <img key={index}src={img}alt={`Slide ${index}`}
            className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>        
       </div>        
    </section>
   

    {/* dkfjlk */}
 <section className="relative w-full h-[500px] md:h-[600px] px-4 md:px-20 py-14 flex flex-col justify-center items-center"> 
  <img className="absolute inset-0 w-full h-full object-cover -z-10"src={well}alt="imag"/> 
  <div className="text-center text-black relative z-10">
    <h2 className="text-3xl font-bold text-red-400 ">Schedule your aluminum & glass service today <br />and experience quality craftsmanship.</h2>
    <p className="text-white mt-4">From sliding doors, office partitions, ACP cladding to toughened glass installations — we deliver durable, <br />
      modern, and aesthetic fabrication solutions using premium materials like Jindal and Hindalco.
    </p>
    <div className="flex justify-center items-center mt-4">
      <button className="rounded-none text-black font-semibold hover:bg-white bg-amber-300 py-2 px-4">Book A Free Site Visit</button>
    </div>
  </div>
</section>
<div className="items-center justify-center">
  <ul className="bg-yellow-400 flex justify-center gap-32 px-10 py-16">
    <li className="text-black font-semibold flex flex-col items-center">
      <span className="text-3xl font-bold">10+</span>
      <span>Happy Clients</span>
    </li>
    <li className="text-black font-semibold flex flex-col items-center">
      <span className="text-3xl font-bold">25K+</span>
      <span>Projects Done</span>
    </li>
    <li className="text-black font-semibold flex flex-col items-center">
      <span className="text-3xl font-bold">521+</span>
      <span>Professional Experts</span>
    </li>
    <li className="text-black font-semibold flex flex-col items-center">
      <span className="text-3xl font-bold">4.6</span>
      <span>Client Rating</span>
    </li>
  </ul>
</div>

  {/* our service */}

    <section className="flex items-center py-12 px-10 gap-10">
    <div className="w-1/2">
    <img className="rounded-lg object-cover w-full h-full"src={house}alt="image1"/>
  </div>  
  <div className="w-1/2 text-left">
    <h2 className="text-red-500 font-semibold">Our Services</h2>
    <p className="text-3xl font-extrabold">
      Trusted Solutions for Aluminum <br /> Fabrication & Glazing Work
    </p>
    <p className="py-3">
      We specialize in Jindal and Hindalco aluminum works — from sliding doors
      and windows to ACP <br /> cladding, glass partitions, and steel railings.
      Our team delivers functional, stylish, and durable <br /> fabrication
      tailored for homes, offices, and commercial buildings.
    </p>
  </div>
</section>

{/* chose*/}

<section className='flex flex-col justify-center items-center px-20 py-14 '>
  <h2 className='text-3xl text-center'> <span className='font-extrabold text-black'>Why</span>{"  "}
  <span className='text-3xl text-center text-blue-500'>Why Choose Us?</span></h2>
  <p className='text-center py-4'>We don't just build structures, we build trust through consistent performance, high quality, and  <br />professional service.</p>
  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-8'>
    <div className='rounded-xl px-4 py-10 flex flex-col items-center  '>
      <img src={exp} alt="" className="size-20 " />
      <h2 className='text-center font-semibold'>10+ Years Experience</h2>
      <p className='py-3 text-center'>We respect your time and always meet our deadlines.</p>
    </div>
     <div className='rounded-xl px-4 py-10 flex flex-col items-center '>
      <img src={time} alt="" className="size-20" />
      <h2 className='text-center font-semibold'>On-Time Delivery</h2>
      <p className='py-3 text-center'>Skilled professionals ensure quality and safety in every job.</p>
    </div>
     <div className='rounded-xl px-4 py-10 flex flex-col items-center '>
      <img src={cert} alt="" className="size-20" />
      <h2 className='text-center font-semibold'>Certified Welders</h2>
      <p className='py-3 text-center'>A decade of expertise in fabrication, glazing, and metal works.</p>
    </div>
     <div className='rounded-xl px-4 py-10 flex flex-col items-center'>
      <img src={sol} alt=""  className="size-20"/>
      <h2 className='text-center font-semibold'>Tailored Solutions</h2>
      <p className='py-3 text-center'>Custom work to match your exact needs and specifications.</p>
    </div>
  </div>
</section>

    { /*Clients Say */}

    <section className='justify-center items-center px-20 py-18   bg-blue-900'>
  <h2 className='text-4xl text-center text-white font-bold'>What Our Clients Say </h2>
  <p className='text-center py-4 text-white'>Real stories from happy clients who trusted us with their fabrication needs.</p>
<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-8'>
    <div className='rounded-xl border px-4 py-10 bg-white '>
    <p className='py-3 text-center '>Krishika Fabrication did a wonderful job with my  <br />
    balcony railings. Highly professional and timely <br />service!</p>
  <p className="flex items-center">
    <span className="bg-amber-400 rounded-full px-2 py-2 text-xl font-semibold">AS</span>
    <span className=" px-4">Anjali Sharma <br />Homeowner</span>    
  </p>
   <div className="flex items-center px-14 "> <img src={star} alt="" className="size-14 " /></div>            
    </div>
     <div className='rounded-xl border px-4 py-10 bg-white '>    
      <p className='py-3 text-center '>I’m impressed by their attention to detail and <br />
       quality. Great communication and excellent <br /> craftsmanship.</p>       
        <p className="flex items-center">
    <span className="bg-amber-400 rounded-full px-2 py-2 text-xl font-semibold">RM</span>
    <span className=" px-4">Rahul Meena
<br />Contractor</span>    
  </p>
   <div className="flex items-center px-14 "> <img src={star} alt="" className="size-14 " /></div>      
    </div>
     <div className='rounded-xl border px-4 py-10 bg-white  '>      
      <p className='py-3 text-center '>Collaborating with Krishika has been seamless. My clients loved the final look!</p>     
       <p className="flex items-center">
    <span className="bg-amber-400 rounded-full px-2 py-2 text-xl font-semibold">SJ</span>
    <span className=" px-4">Sonia Jain<br />Interior Designer</span>    
  </p>
   <div className="flex items-center px-14 "> <img src={star} alt="" className="size-14 " /></div>
    </div>
    </div>    
</section>

 {/* achievements */}

  <section className='flex flex-col justify-center items-center px-28 py-18 '>
  <h2 className='text-4xl text-center font-bold'>Our Achievements </h2>
  <p className='text-center py-4 '>We take pride in our dedication, quality, and consistent delivery. Here's a quick <br />snapshot of our success.</p>
  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-8'>
    <div className='rounded-xl border px-4 py-10 flex flex-col items-center '>
      <img src={work} alt="" className="size-10 "  />
    <p className='py-3 text-center  '> <span className='text-blue-800  text-2xl font-bold'>100+</span> <br />Projects Completed</p>
    </div>
     <div className='rounded-xl border  px-4 py-10 flex flex-col items-center '>    
      <img src={medel} alt="" className="size-10"  />
      <p className='py-3 text-center '> <span className='text-blue-800  text-2xl font-bold'>95%</span> <br />Client Satisfaction</p>
    </div>
     <div className='rounded-xl border   px-4 py-10 flex flex-col items-center  '>
      <img src={people} alt="" className="size-10"  />      
      <p className='py-3 text-center '> <span className='text-blue-800  text-2xl font-bold'> 20+</span> <br />Skilled Fabricators</p>
    </div>
     <div className='rounded-xl border  px-4 py-10 flex flex-col items-center  '>   
      <img src={smile} alt="" className="size-10" />   
      <p className='py-3 text-center '> <span className='text-blue-800  text-2xl font-bold'>20+</span> <br />Years of Experience</p>
    </div>
    </div> 
    </section>

  {/* project gallery*/}

     <section className=' flex flex-col justify-center items-center px-28 py-18 '>
  <h2 className='text-4xl text-center font-bold'>Project Gallery </h2>
  <p className='text-center py-4 '>Explore some of our recent projects across various services.</p>
 <ul className='flex flex-row gap-6 py-4'>
  {categories.map((item, index) => (
    <li 
      key={index}className="rounded-xl">
      {item}
    </li>
  ))}
</ul>  
<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6'>
    <div className=' rounded-2xl border  '>
    <img className='rounded-2xl  w-full h-full' src={project1} alt="kam" />
    <button className='text-xl'>100g</button>
    </div>
     <div className='rounded-xl border '>    
     <img className='rounded-2xl  w-full h-full' src={project2} alt="kam"/>
    </div>
     <div className='rounded-xl border   '>      
     <img className='rounded-2xl  w-full h-full'  src={project3} alt="kam"/>
    </div>
    </div> 
    </section>

  {/*industries*/}

    <section className='flex flex-col justify-center items-center px-20 py-14 '>
  <h2 className='text-3xl text-center'> <span className='font-extrabold text-black'>Industries We</span>{"  "}
  <span className='text-3xl text-center text-blue-500'>Serve</span></h2>
  <p className='text-center py-4'>Our versatile expertise spans across residential, commercial, industrial, and public sector <br /> projects.</p>
  <div className='grid grid-cols-4  gap-8 mt-10 items-center'>
    <div className='rounded-xl border p-4 text-center '>
       <FaCity className="text-4xl text-blue-500" />
      <h2 className=' font-semibold text-xl '>Residential</h2>
      <p className='py-3 '>Customized fabrication solutions for <br /> homes, apartments, and private villas.</p>
    </div>
     <div className='rounded-xl border p-4 text-center '>
     <FaBuilding className="text-4xl text-black" />
      <h2 className='font-semibold text-xl '>Commercial</h2>
      <p className='py-3 '>Expertise in glass facades, office <br /> partitions, and shopfront fittings.</p>
    </div>
     <div className='rounded-xl border p-4 text-center  '>
     <FaHouseChimney className="text-4xl text-yellow-300" />
      <h2 className='font-semibold text-xl '>Industrial</h2>
      <p className='py-3'>Reliable metalwork for warehouses, <br /> plants, and heavy-duty industrial.</p>
    </div>
     <div className='rounded-xl border p-4 text-center '>
      <FaFlag className="text-4xl text-red-600" />
      <h2 className='font-semibold text-xl '>Government Contracts</h2>
      <p className='py-3'>Experience in public infrastructure and <br /> government-certified projects.</p>
    </div>
  </div>
</section>


{/* Blog*/}

 <section className='px-6 py-16'>
  <h2 className='text-4xl text-center font-bold mb-4'>Blog & Knowledge Center</h2>
  <p className='text-center '>Stay updated with practical guides and industry-leading knowledge to empower <br /> your project decisions.
  </p>
  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6'>
    <div className='rounded-xl border flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300'>
      <img className='w-full h-48 object-cover' src={b} alt="kam" />
      <div className='p-4 flex flex-col flex-1'>
        <p className='text-gray-500 text-sm mb-1'>June 1, 2025</p>
        <h2 className='text-blue-800 text-xl font-semibold mb-2'>Choosing the Right Railings: A Practical Guide</h2>
        <p className='text-gray-700 flex-1 mb-4'>Discover key factors for selecting railings that balance safety, aesthetics, and long-term durability.
        </p>
        <button className='mt-auto text-blue-700 hover:bg-amber-400 px-4 py-2 rounded transition-colors duration-300'>
          Read More
        </button>
      </div>
    </div>
    <div className='rounded-xl border flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300'>
      <img className='w-full h-48 object-cover' src={b2} alt="kam" />
      <div className='p-4 flex flex-col flex-1'>
        <p className='text-gray-500 text-sm mb-1'>May 20, 2025</p>
        <h2 className='text-blue-800 text-xl font-semibold mb-2'>Emerging Trends in Modern Metal Fabrication</h2>
        <p className='text-gray-700 flex-1 mb-4'>Explore the latest innovations, sustainable practices, and smarter production techniques in metal fabrication.
        </p>
        <button className='mt-auto text-blue-700 hover:bg-amber-400 px-4 py-2 rounded transition-colors duration-300'>
          Read More
        </button>
      </div>
    </div> 
    <div className='rounded-xl border flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300'>
      <img className='w-full h-48 object-cover' src={b3} alt="kam" />
      <div className='p-4 flex flex-col flex-1'>
        <p className='text-gray-500 text-sm mb-1'>May 5, 2025</p>
        <h2 className='text-blue-800 text-xl font-semibold mb-2'>Why Aluminum Windows Are a Smart Investment</h2>
        <p className='text-gray-700 flex-1 mb-4'>Explore the long-term value, aesthetic strength, and energy efficiency offered by aluminum window systems.
        </p>
        <button className='mt-auto text-blue-700 hover:bg-amber-400 px-4 py-2 rounded transition-colors duration-300'>Read More</button>
      </div>
    </div>
  </div>
</section>

  {/* parallax */}
      
       <section
  className='flex justify-center items-center h-[60vh] sm:h-[70vh] md:h-screen bg-fixed bg-center bg-cover px-4 md:px-20'
  style={{ backgroundImage: `url(${alu})` }}
>
  <div className='text-center md:text-center max-w-4xl'>
    <h2 className='text-3xl sm:text-4xl md:text-6xl font-extrabold text-yellow-500'>
      Premium Aluminum
    </h2>
    <hr className='bg-black mt-2 mb-2 w-24 mx-auto md:w-36' />
    <p className='text-yellow-400 font-bold mt-2 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed'>
      “We provide top-quality aluminum and glass fabrication solutions tailored for modern <br className='hidden md:block' /> 
      homes and offices. From custom doors, windows, and partitions to elegant glass installations, <br className='hidden md:block' /> 
      our services combine durability, precision, and contemporary design to meet every client’s needs.
    </p>
  </div>
</section>

      
       {/* build */}
   <section className="flex flex-col gap-10 px-6 md:px-14 py-8 bg-gray-50">
  <div className="text-center md:text-left">
    <h2 className="font-extrabold text-3xl md:text-4xl">
      Let's <span className="text-blue-600">Build Something Strong</span> Together
    </h2>
    <p className="text-gray-700 mt-3 text-base md:text-lg">
      From aluminum doors and windows to glass glazing, steel railings, and <br /> office cabins — 
      we're here to bring your ideas to life with <br /> quality craftsmanship and timely delivery.
    </p>
  </div>  
 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 items-start"> 
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 px-2">
      <div>
        <p className="font-semibold">📞 Call for Inquiry</p>
        <p className="text-gray-700 text-sm">086199 65763</p>
      </div>
      <div>
        <p className="font-semibold">✉️ Send us an Email</p>
        <p className="text-gray-700 text-sm">info@krishikafab.com</p>
      </div>
      <div>
        <p className="font-semibold">🕒 Opening Hours</p>
        <p className="text-gray-700 text-sm">Mon – Sat: 9:00 AM – 7:00 PM <br /> Sunday: Closed</p>
      </div>
      <div>
        <p className="font-semibold">📍 Office Location</p>
        <address className="text-gray-700 text-sm not-italic">
          A-13, Pathik Bhawan Colony, Mahaveer Colony, Kartarpura, Gopal Pura Mode, Jaipur, Rajasthan 302006
        </address>
      </div>
    </div>   
    <div className="bg-white shadow-md rounded-lg p-6 max-w-lg mx-auto">
      <h2 className="text-3xl font-bold text-blue-600 text-center mb-4">Get in Touch</h2>
      <p className="text-center text-gray-600 mb-6 text-sm">
        Fill out the form below and our team will get back to you soon.
      </p>
      <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input type="text" placeholder="First Name" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
        <input type="text" placeholder="Last Name" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
        <input type="email" placeholder="Email Address" className="md:col-span-2 w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
        <textarea placeholder="Your message..." className="md:col-span-2 w-full border border-gray-300 rounded px-3 py-2 h-28 focus:outline-none focus:ring-2 focus:ring-blue-500" required></textarea>
        <button type="submit" className="md:col-span-2 bg-blue-500 hover:bg-blue-600 text-white font-bold px-5 py-2 rounded shadow transition-all duration-300">
          Send Message
        </button>
      </form>
    </div>
  </div>
</section>

{/* footer*/}

  <section className=" flex justify-between items-center bg-blue-900 text-white py-14 px-14 pb-14">
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-10">
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded bg-yellow-500 text-black flex items-center justify-center font-bold text-xl shadow-lg">
          W
        </div>
        <h1 className="text-white font-bold text-center text-2xl">
          KRISHIKA
        </h1>
      </div>
      <p className=" text-white ">
        We provide tailored solutions in aluminum,<br /> glazing, steel, and more. Let us build your <br /> dream — with strength, style, and precision.
      </p>
      </div>
    <div>
      <h2 className="text-white font-semibold text-lg ">Company</h2>
      <hr className='bg-gray-700'/>
      <ul className="flex flex-col mt-3">
        <li className="hover:text-white">Home</li>
        <li className="hover:text-white">About Us</li>
        <li className="hover:text-white">Serives</li>
        <li className="hover:text-white"> Contact</li>
        <li className="hover:text-white"> For Client</li>
        </ul>
    </div>
    <div>
      <h2 className="text-white font-semibold text-lg ">Services</h2>
      <hr className='bg-gray-700'/>
      <ul className="flex flex-col mt-3">
        <li className="hover:text-white">Aluminum Fabrication</li>
        <li className="hover:text-white">Glass Glazing</li>
        <li className="hover:text-white">Steel Railings</li>
        <li className="hover:text-white">Partitions & Cabins</li>
        <li className="hover:text-white">Custom Projects</li>
        </ul>
    </div>
    <div><h2>Newsletter</h2>
     <hr className='bg-gray-700'/>
    <p>Stay updated with our latest services and <br /> offers.</p>
    <p className='py-2 text-black font-semibold '>Email Address</p>
    <button className='text-black bg-amber-300 rounded pt-2 px-10 py-3'>Subsribe Now</button>
    </div>
  </div>
  <div className='flex justify-center items-center'>
     <p className="text-center mt-12">© 2025 Krishika Fab — All rights reserved.</p>
  </div> 
   
    </section>
    
    </>
  )
}
