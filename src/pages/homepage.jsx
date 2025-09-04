
import React from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import {Link} from "react-router-dom";
import Header from "../components/header";
import Chatbot from "../components/chatbot";
import { AlarmClockCheck, BookCopy, CreditCard, UsersRound, Apple, ChartNoAxesCombined, Dumbbell, ClipboardCheck } from "lucide-react";

// Import slick styles
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Import local images
import img1 from "../assests/img1.jpg";
import img2 from "../assests/img2.jpg";
import img3 from "../assests/img3.jpg";
import img4 from "../assests/img4.jpg";
import img5 from "../assests/img5.jpg";
import img7 from "../assests/img7.png";
import img9 from "../assests/img9.png";

const HomePage = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000
  };

  const images = [ img2, img3, img4, img5];
  const boxes = [
    { title: "Member Transformations", text: "Meet Sarah — she’s lost 18kg and gained unstoppable confidence in just 6 months!" },
    { title: "Weekly Workout Tip", text: "Boost calorie burn by adding 10 minutes of jump rope after your workout" },
    { title: " Trainer Spotlight", text: "This week: Coach Amir — 5 years experience in strength training & rehab." },
    { title: "Healthy Recipe of the Week", text: "Protein-packed overnight oats — ready in 5 mins, perfect for busy mornings." },
    { title: "Upcoming Events", text: "Don’t miss our Saturday Bootcamp — outdoor fun & fat-burning workouts!" },
    { title: "Gym Etiquette Reminder", text: "Please re-rack your weights — a tidy gym is a happy gym!" },
    { title: "Myth vs Fact", text: "Myth: Lifting makes women bulky Fact: Strength training creates lean, toned muscles" },
    { title: " Member Quote", text: "This gym feels like a second home — the support here is unmatched!” – Ahmed, member since 2022" },
  ];

  return (
    <>
      <div className="w-full overflow-hidden">
        <Header/>
        <Slider {...settings}>
          {images.map((src, index) => (
            <div key={index}>
              <img
                src={src}
                alt={`Slide ${index}`}
                className="w-full h-[790px] object-cover"
              />

            </div>
          ))}
        </Slider>
      </div>
      <div>
        <h1 className="text-7xl text-center font-bold mt-44 mb-4 gradient-text text-gray-800 font-heading">Features you must explore</h1>
        <p className="text-gray-800 text-xl font-medium mb-28 font-oswald">Discover powerful features crafted to simplify your work and enhance your experience.<br /> Fast, reliable, and designed to fit your needs.</p>
        <div className="grid grid-cols-4 grid-rows-2 gap-10 gap-y-14 p-4 w-[1250px] h-[700px] align-center ml-36">
          <div className="bg-gray-50/100 p-4 rounded-3xl hover:border-gray-300 border-gray-100 border text-xl text-gray-600 font-semibold pt-12 transition-all duration-300 ease-in-out transform hover:-translate-y-4">
            <div className="border bg-gray-800 rounded-full w-14 h-14 -mt-20 ml-24">
              <AlarmClockCheck
                className="text-white w-9 h-9 ml-[9px] mt-2 " />
            </div>
            <h1 className="pt-6 font-oswald">24/7 Access</h1>
            <p className="text-sm leading-relaxed font-oswald text-gray-800 font-normal p-3 mt-4">Work out at any hour that fits your lifestyle. Whether it’s early mornings or late nights, your membership guarantees uninterrupted access. Perfect for those with unpredictable schedules.</p>
          </div>
          <div className="bg-gray-50/100 p-4  rounded-3xl hover:border-gray-300 border-gray-100 border text-xl text-gray-600 font-semibold pt-12 transition-all duration-300 ease-in-out transform hover:-translate-y-4">
            <div className="border bg-gray-800 rounded-full w-14 h-14 -mt-20 ml-24">
              <BookCopy
                className="text-white w-9 h-9 ml-[9px] mt-2  " />
            </div>
            <h1 className="pt-6 font-oswald">Online Bookings</h1>
            <p className="text-sm text-gray-800 leading-relaxed font-normal font-oswald p-3 mt-4">Reserve gym slots, personal training sessions, or classes instantly. Avoid waiting times and secure your preferred schedule in seconds. Manage all bookings from your phone or laptop.</p>
          </div>
          <div className="bg-gray-50/100 p-4 rounded-3xl hover:border-gray-300 border-gray-100 border text-xl text-gray-600 font-semibold pt-12 transition-all duration-300 ease-in-out transform hover:-translate-y-4">
            <div className="border bg-gray-800 rounded-full w-14 h-14 -mt-20 ml-24">
              <CreditCard
                className="text-white w-9 h-9 ml-[9px] mt-2  " />
            </div>
            <h1 className="pt-6 font-oswald">Payments</h1>
            <p className="text-sm text-gray-800 font-oswald leading-relaxed font-normal p-3 mt-4">Make transactions quick, secure, and stress-free. Multiple payment options including credit cards, online banking, and wallets. Automatic receipts keep your records organized.

            </p>
          </div>
          <div className="bg-gray-50/100 p-4 rounded-3xl hover:border-gray-300 border-gray-100 border text-xl text-gray-600 font-semibold pt-12 transition-all duration-300 ease-in-out transform hover:-translate-y-4">
            <div className="border bg-gray-800 rounded-full w-14 h-14 -mt-20 ml-24">
              <UsersRound
                className="text-white w-9 h-9 ml-[9px] mt-2 " />
            </div>
            <h1 className="pt-6 font-oswald">Member Management</h1>
            <p className="text-sm text-gray-800 font-oswald leading-relaxed font-normal p-3 mt-4">Track attendance, renewals, and personal progress from one dashboard. Easily update member details and preferences. Improve engagement with personalized communication tools.</p>
          </div>
          <div className="bg-gray-50/100 p-4 rounded-3xl hover:border-gray-300 border-gray-100 border text-xl text-gray-600 font-semibold pt-12 transition-all duration-300 ease-in-out transform hover:-translate-y-4">
            <div className="border bg-gray-800 rounded-full w-14 h-14 -mt-20 ml-24">
              <ClipboardCheck
                className="text-white w-9 h-9 ml-[9px] mt-2  " />
            </div>
            <h1 className="pt-6 font-oswald">Online Registration</h1>
            <p className="text-sm font-oswald text-gray-800 leading-relaxed font-normal p-3 mt-4">Sign up for membership without stepping foot in the gym. Complete forms, upload documents, and make payments online. Get instant confirmation and access details.</p>
          </div>
          <div className="bg-gray-50/100 p-4 rounded-3xl hover:border-gray-300 border-gray-100 border text-xl text-gray-600 font-semibold pt-12 transition-all duration-300 ease-in-out transform hover:-translate-y-4">
            <div className="border bg-gray-800 rounded-full w-14 h-14 -mt-20 ml-24">
              <Apple
                className="text-white w-9 h-9 ml-[9px] mt-2  " />
            </div>
            <h1 className="pt-6 font-oswald"> Diet Plans</h1>
            <p className="text-sm text-gray-800 leading-relaxed font-oswald font-normal p-3 mt-4">Get tailored diet plans created by experts to match your fitness goals and lifestyle.
              From calorie management to balanced meals, we help you eat smart and stay energized.</p>
          </div>
          <div className="bg-gray-50/100 p-4 rounded-3xl hover:border-gray-300 border-gray-100 border text-xl text-gray-600 font-semibold pt-12 transition-all duration-300 ease-in-out transform hover:-translate-y-4">
            <div className="border bg-gray-800 rounded-full w-14 h-14 -mt-20 ml-24">
              <ChartNoAxesCombined
                className="text-white w-9 h-9 ml-[9px] mt-2 " />
            </div>
            <h1 className="pt-6 font-oswald"> Progress Tracking</h1>
            <p className="text-sm text-gray-800 font-oswald leading-relaxed font-normal p-3 mt-4">Track your workouts, weight, and measurements over time with easy-to-read stats.
              Visual progress reports keep you motivated and help you reach your targets faster.</p>
          </div>
          <div className="bg-gray-50/100 p-4 rounded-3xl hover:border-gray-300 border-gray-100 border text-xl text-gray-600 font-semibold pt-12 transition-all duration-300 ease-in-out transform hover:-translate-y-4">
            <div className="border bg-gray-800 rounded-full w-14 h-14 -mt-20 ml-24">
              <Dumbbell
                className="text-white w-9 h-9 ml-[9px] mt-2  " />
            </div>
            <h1 className="pt-6 font-oswald"> Trainer Scheduling</h1>
            <p className="text-sm text-gray-800 font-oswald  leading-relaxed font-normal p-3 mt-4">Easily schedule sessions with your favorite trainers through a simple booking system.
              Never miss a workout with timely reminders and flexible rescheduling options.</p>
          </div>

        </div>
        {/* <div className="flex mb-40 mt-12 gap-12">
          <div>
            <h1 className="text-5xl font-bold gradient-text mt-40  text-gray-800">Challenges And Leaderboards</h1>
            <p className="text-lg font-medium  leading-loose w-[850px] text-gray-800 m-4 ml-32">Push your limits and stay motivated with our exciting gym challenges! Whether it’s a monthly strength contest, a cardio endurance race, or a fun group fitness challenge, there’s always a new goal to aim for. Track your performance on our real-time leaderboards and see how you stack up against fellow members. Celebrate milestones, earn badges, and take pride in climbing the ranks. These challenges aren’t just about competition — they’re about building a stronger, healthier you while connecting with a community that cheers you on. Step up, stay consistent, and claim your spot at the top! Every achievement you unlock brings you one step closer to your ultimate fitness goals. With each challenge, you’ll discover just how much you’re capable of — and inspire others to do the same. Together, we rise, one challenge at a time.</p>
          </div>
          <div>
           <img src={img6} alt="Gym" className="w-full mt-20  h-[500px] object-cover" />
          </div>
        </div> */}
        <div className="flex mb-40 mt-12 gap-20">
          {/* Paragraph block */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl  font-oswald font-bold gradient-text mt-40 text-gray-800">
              Challenges And Leaderboards
            </h1>
            <p className="text-lg font-oswald font-medium leading-loose w-[850px] text-gray-800 m-4 ml-32">
              Push your limits and stay motivated with our exciting gym challenges!
              Whether it’s a monthly strength contest, a cardio endurance race, or a
              fun group fitness challenge, there’s always a new goal to aim for.
              Track your performance on our real-time leaderboards and see how you
              stack up against fellow members. Celebrate milestones, earn badges,
              and take pride in climbing the ranks. These challenges aren’t just
              about competition — they’re about building a stronger, healthier you
              while connecting with a community that cheers you on. Step up, stay
              consistent, and claim your spot at the top! Every achievement you
              unlock brings you one step closer to your ultimate fitness goals. With
              each challenge, you’ll discover just how much you’re capable of — and
              inspire others to do the same. Together, we rise, one challenge at a
              time.
            </p>
          </motion.div>

          {/* Image block */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src={img7}
              alt="Gym"
              className="w-full h-[500px] mt-12 object-cover"
            />
          </motion.div>
        </div>
        <div className="w-[1300px] h-[400px] ml-[110px] overflow-visible ">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={3} // Number of boxes shown at once
            loop={true}
            autoplay={{
              delay: 2000, // 2 seconds
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            style={{
              "--swiper-pagination-color": "#0A0A0A",
              "--swiper-pagination-bullet-size": "6px",
              "--swiper-pagination-bullet-inactive-color": "#A3A3A3",
              "--swiper-pagination-bullet-inactive-opacity": "60%",
              "--swiper-pagination-bullet-inactive-margintop": "20px",

            }}

          >
            {boxes.map((box, index) => (
              <SwiperSlide key={index}>
                <div className="w-[400px] m-10  h-80 ml-60 bg-white border-gray-200 shadow-lg border rounded-3xl  p-4 flex flex-col justify-center items-center">
                  <h2 className="text-xl font-semibold font-oswald mb-2 text-gray-600">{box.title}</h2>
                  <p className="text-gray-600 font-oswald text-md italic text-center">{box.text}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="my-44 relative">
          <img
            src={img9}
            alt="gym"
            className="w-full h-[800px] object-cover"
          />

          <h1 className="absolute inset-0 flex w-[700px] items-center justify-center z-20 text-5xl font-bold gradient-text1 text-white">
            Your Fitness Journey Starts Here!
          </h1>
          <Link
          to="/register"
          >
            <button  className=" items-center w-64 h-16 p-2 m-1 rounded-xl text-xl font-bold font-oswald text-white bg-black hover:rounded-full my-24  animate-updown">
              Register Now
            </button>
          </Link>
        </div>
<Chatbot
className="fixed"/>

      </div>
    </>
  );
};

export default HomePage;
