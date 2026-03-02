import React, { useState } from 'react'
import heroImg from '../assets/image.webp';
import frame from '../assets/frame.png'
import { Award, BookOpen, Building2, Calendar, CheckCircle, Clock, FileText, Heart, IndianRupee, Target, TrendingUp, User, Users, Video, Plus, Sparkles, Mic, X, LucideStars } from 'lucide-react';
import about from '../assets/about.webp'
import img1 from '../assets/img1.webp'
import img2 from '../assets/img2.webp'
import img3 from '../assets/img3.webp'
import logo from '../assets/logo.webp';
import bg from '../assets/back.webp';
import m from '../assets/m.webp';
import c from '../assets/Container.webp';

function Consultation() {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [openIndex, setOpenIndex] = useState(null);

  const handleBooking = () => {
    // Add your booking logic here
    alert('Redirecting to booking page...');
  };

  const dates = [
    { day: 'Mon', date: '12 Nov' },
    { day: 'Tue', date: '13 Nov' },
    { day: 'Wed', date: '14 Nov' },
    { day: 'Thu', date: '15 Nov' },
    { day: 'Fri', date: '16 Nov' },
    { day: 'Sat', date: '17 Nov' }
  ];

  const times = [
    { slot: '9:00 AM' },
    { slot: '11:00 AM' },
    { slot: '2:00 PM' },
    { slot: '4:00 PM' },
    { slot: '6:00 PM' }
  ];

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) {
      alert('Please select both date and time');
      return;
    }
    alert(`Booking confirmed for ${selectedDate} at ${selectedTime}`);
  };



  const topics = [
    {
      icon: Target,
      title: 'Purpose-Driven Leadership',
      description: 'Discover how to lead with authenticity and create meaningful change in your organization.'
    },
    {
      icon: TrendingUp,
      title: 'Sustainable Urban Growth',
      description: 'Learn strategies for developing cities that balance growth with environmental responsibility.'
    },
    {
      icon: Building2,
      title: 'Real Estate Wealth Strategy',
      description: 'Build generational wealth through smart real estate investments and market insights.'
    },
    {
      icon: Heart,
      title: 'Social Entrepreneurship',
      description: 'Turn your passion for social good into a sustainable and profitable business model.'
    }
  ];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    currentSituation: '',
    goals: '',
    timeline: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleTimelineSelect = (timeline) => {
    setFormData({
      ...formData,
      timeline: timeline
    });
  };
  const handleSubmit = () => {
    // Validate required fields
    if (!formData.name || !formData.email || !formData.currentSituation || !formData.goals || !formData.timeline) {
      alert('Please fill in all fields');
      return;
    }

    console.log('Form submitted:', formData);
    alert('Thank you! Your journey details have been submitted.');

    // Reset form
    setFormData({
      name: '',
      email: '',
      currentSituation: '',
      goals: '',
      timeline: ''
    });
  };

  const timelineOptions = [
    { value: 'This week', label: 'This week' },
    { value: 'This month', label: 'This month' },
    { value: 'Next quarter', label: 'Next quarter' }
  ];

  const sessions = [
    {
      number: 1,
      title: 'Session 1',
      duration: '60 minutes',
      heading: 'Deep Dive & Strategy',
      items: [
        'Analyze your current situation in detail',
        'Identify key opportunities and blockers',
        'Create a customized roadmap',
        'Define success metrics'
      ]
    },
    {
      number: 2,
      title: 'Session 2',
      duration: '60 minutes',
      heading: 'Action Plan & Implementation',
      items: [
        'Review progress from Session 1',
        'Refine strategies based on feedback',
        'Create actionable next steps',
        'Ongoing support guidance'
      ]
    }
  ];

  const packageFeatures = [
    {
      icon: Calendar,
      title: '2 Private Sessions',
      description: '1 hour each, scheduled flexibly'
    },
    {
      icon: FileText,
      title: 'Personalized Materials',
      description: 'Pre-work & follow-up documents'
    },
    {
      icon: Video,
      title: 'Google Meet',
      description: 'Convenient online sessions'
    },
    {
      icon: Users,
      title: 'Direct Access',
      description: 'Email support between sessions'
    }
  ];

  const faqs = [
    {
      question: "What can I expect from a consultation session?",
      answer: "This book is ideal for family office professionals, high-net-worth individuals, real estate investors, wealth managers, and anyone looking to understand how family offices approach real estate investing. Whether you're managing a family office or considering establishing one, this guide provides valuable insights into real estate strategies used by ultra-wealthy families."
    },
    {
      question: "How long is each session?",
      answer: "Absolutely! The book is designed to be accessible to beginners while providing enough depth for experienced professionals. It breaks down complex concepts into simple, actionable insights. You don't need prior experience in family offices or real estate to benefit from this guide. The simplified approach makes it perfect for anyone starting their journey in this space."
    },
    {
      question: "Can I choose the topics covered in my session?",
      answer: "The book covers a comprehensive range of topics including family office structure and governance, real estate investment strategies, portfolio diversification, risk management, deal sourcing and evaluation, financing options, tax optimization strategies, property management, succession planning, and case studies from successful family office real estate portfolios."
    },
    {
      question: "What is your refund policy?",
      answer: "The book takes a global perspective, featuring examples and case studies from family offices around the world including North America, Europe, Asia, and the Middle East. While principles are universally applicable, the book also addresses regional considerations and market-specific strategies to help readers understand how to adapt approaches to different markets."
    },
    {
      question: "Can I get a refund after the first session?",
      answer: "Family Office Real Estate Simplified is available in multiple formats to suit your reading preference: Hardcover, Paperback, Kindle/Digital eBook, and Audiobook. All formats contain the same comprehensive content, allowing you to choose the format that works best for your lifestyle and learning style."
    },
    {
      question: " Can I reschedule my session?",
      answer: "Unlike general real estate investment books, this guide specifically focuses on the family office perspective, combining generational wealth preservation with real estate investing. It addresses unique challenges faced by family offices such as multi-generational planning, governance structures, and balancing financial returns with family values. The simplified approach makes sophisticated strategies accessible without dumbing down the content."
    },
    {
      question: "How many times can I reschedule?",
      answer: "The author brings decades of experience working with family offices and real estate investment firms globally. With a proven track record of helping ultra-high-net-worth families build and manage successful real estate portfolios, the author combines academic knowledge with practical, real-world experience. The book draws on actual case studies and lessons learned from managing billions in family office real estate assets."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const links = [
    {
      id: 1,
      link: "About",
      src: "#about-book"
    },
    {
      id: 2,
      link: "Topics",
      src: "#topics"
    },
    {
      id: 3,
      link: "Book Session",
      src: "#session"
    },
    {
      id: 4,
      link: "FAQs",
      src: "#faqs"
    },


  ]
  return (
    <div className='min-h-screen'>
      {/* hero */}
      <section className="w-full bg-white pt-16 pb-0 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-10">

          {/* LEFT (60%) */}
          <div className="w-full lg:w-[70%]">
            <h1 className="text-4xl md:text-5xl font-bold text-[#08368B] leading-tight">
              Transform Your Vision Into Impact <br />
              With A <span className="text-[#08368B]">1-on-1 Consultation</span>
            </h1>

            <p className="mt-4 text-[#111111] text-[20px] leading-relaxed text-justify">
              Exclusive 2-Session Mentorship with Dr. Mamata Dhiraj Jain designed
              for leaders, investors, and changemakers ready to elevate purpose and profit.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="flex flex-col sm:flex-row gap-4">
  <button
    onClick={() => (window.location.href = '/consultation/checkout?type=ebook&duration=30min&price=10000')}
    className="animate-bounce bg-gradient-to-r from-[#06378D] to-[#008CFF] text-white px-6 py-3 rounded-full font-medium shadow-md hover:opacity-90 transition"
  >
    Book 30 Min Consultation
  </button>

  <button
    onClick={() => (window.location.href = '/consultation/checkout?type=hardcopy&duration=60min&price=15000')}
    className="animate-bounce bg-gradient-to-r from-[#06378D] to-[#008CFF] text-white px-6 py-3 rounded-full font-medium shadow-md hover:opacity-90 transition"
  >
    Book 1 Hour Consultation 
  </button>
</div>

              {/* <button onClick={() => window.open("https://links.1xl.com/DrMamataJain.com", "_blank")} className="border border-gray-400 px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition">
                Take Pre-Consultation Questionnaire
              </button> */}
            </div>

            {/* Social Proof */}
            <div className="mt-6 flex items-center gap-5">
              {/* Avatars (Characters) */}
<div className="flex -space-x-3">
  {["A", "R", "K"].map((char, index) => (
    <div
      key={index}
      className="w-10 h-10 rounded-full bg-[#123050] text-white 
                 flex items-center justify-center text-sm font-semibold
                 border-2 border-white"
    >
      {char}
    </div>
  ))}

  <div
    className="w-10 h-10 rounded-full bg-gray-200 text-gray-700
               flex items-center justify-center text-sm font-semibold
               border-2 border-white"
  >
    +1K
  </div>
</div>


              {/* Ratings */}
              <div>
                <p className="flex items-center gap-1 text-yellow-500 text-sm">
                  ⭐⭐⭐⭐☆ <span className="text-gray-700 ml-1">4.0+</span>
                </p>
                <p className="text-xs text-gray-500 -mt-1">500+ successful consultations</p>
              </div>
            </div>

            {/* Achievements */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-10">

              {/* Item 1 */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white shadow-md rounded-full flex items-center justify-center">
                  <CheckCircle className="text-[#08368B] w-7 h-7" />
                </div>
                <div>
                  <p className="font-semibold text-base">Award Winner</p>
                  <p className="text-sm text-gray-600">Indo Global & Shakti 2025</p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white shadow-md rounded-full flex items-center justify-center">
                  <Users className="text-[#08368B] w-7 h-7" />
                </div>
                <div>
                  <p className="font-semibold text-base">Trusted By</p>
                  <p className="text-sm text-gray-600">500+ Global Leaders</p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white shadow-md rounded-full flex items-center justify-center">
                  <Mic className="text-[#08368B] w-7 h-7" />
                </div>
                <div>
                  <p className="font-semibold text-base">Featured Speaker</p>
                  <p className="text-sm text-gray-600">TEDx & Global Events</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT (40%) */}
          <div className="w-full lg:w-[30%] flex justify-center lg:justify-end">
            <img
              src={heroImg}
              alt="Dr. Mamata Jain"
              className="w-full max-w-md lg:max-w-md lg:mb-[-60px]"
            />
          </div>

        </div>
      </section>

      {/* consultation details  */}
      <div className=" bg-[#0047FF0D] flex items-center justify-center p-8">
        <div className="max-w-7xl w-full">
          {/* Header */}
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-[50px] font-bold text-[#08368B] mb-3">
              Consultation Details
            </h2>
            <p className="text-gray-700 text-lg mt-7">
              Everything you need to know
            </p>
          </div>

          {/* Details Card */}
          {/* Details Card */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

  {/* 30 Min Card */}
  <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
    <h3 className="text-xl font-bold text-[#08368B] mb-6 text-center">30 Min Consultation</h3>
    <div className="space-y-6">
      {[
        { icon: IndianRupee, label: 'Price', value: '₹10,000' },
        { icon: Video, label: 'Mode', value: 'Google Meet (Online Only)' },
        { icon: Clock, label: 'Duration', value: '30 Minutes' },
        { icon: User, label: 'Consultant', value: 'Dr. Mamata Dhiraj Jain' },
      ].map((detail, index) => (
        <div key={index} className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <detail.icon className="w-6 h-6 text-[#08368B] stroke-[2]" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-gray-600 text-sm mb-1">{detail.label}</p>
            <p className="text-gray-900 font-medium text-lg">{detail.value}</p>
          </div>
        </div>
      ))}
    </div>
    <div className="my-6 border-t border-gray-200"></div>
    <div className="flex justify-center">
      <button
        onClick={() => (window.location.href = '/consultation/checkout?type=ebook&duration=30min&price=10000')}
        className="animate-bounce bg-gradient-to-r from-[#06378D] to-[#008CFF] text-white font-semibold px-6 py-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 text-base inline-flex items-center gap-2 text-center"
      >
        Book 30 Min Consultation
      </button>
    </div>
  </div>

  {/* 1 Hour Card */}
  <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
    <h3 className="text-xl font-bold text-[#08368B] mb-6 text-center">1 Hour Consultation</h3>
    <div className="space-y-6">
      {[
        { icon: IndianRupee, label: 'Price', value: '₹15,000' },
        { icon: Video, label: 'Mode', value: 'Google Meet (Online Only)' },
        { icon: Clock, label: 'Duration', value: '1 Hour' },
        { icon: User, label: 'Consultant', value: 'Dr. Mamata Dhiraj Jain' },
      ].map((detail, index) => (
        <div key={index} className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <detail.icon className="w-6 h-6 text-[#08368B] stroke-[2]" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-gray-600 text-sm mb-1">{detail.label}</p>
            <p className="text-gray-900 font-medium text-lg">{detail.value}</p>
          </div>
        </div>
      ))}
    </div>
    <div className="my-6 border-t border-gray-200"></div>
    <div className="flex justify-center">
      <button
        onClick={() => (window.location.href = '/consultation/checkout?type=hardcopy&duration=60min&price=15000')}
        className="animate-bounce bg-gradient-to-r from-[#06378D] to-[#008CFF] text-white font-semibold px-6 py-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 text-base inline-flex items-center gap-2 text-center"
      >
        Book 1 Hour Consultation
      </button>
    </div>
  </div>

</div>
        </div>
      </div>

      {/* about  */}
      <div id='about-book' className="bg--white flex items-center justify-center p-8">
        <div className="max-w-6xl w-full">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-[50px] font-bold text-[#08368B] mb-4">
              About Dr. Mamata Dhiraj Jain
            </h2>
            <p className="text-[#111111] text-[20px] max-w-4xl mx-auto text-justify leading-relaxed">
              A visionary leader, TEDx speaker, and author dedicated to creating sustainable impact
              through real estate, leadership development, and social empowerment.
            </p>
          </div>

          {/* Main Content Card */}
          <div className="bg-gradient-to-br from-[#06378D] to-[#008CFF] rounded-3xl shadow-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Left Column - Text Content */}
              <div className="text-white space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                  A Legacy of Resilience, Vision, and Empowerment
                </h2>

                <p className="text-blue-50 leading-relaxed text-justify">
                  Dr. Mamata Dhiraj Jain is the Managing Director of 1XL Infra & Real Estate Development LLC,
                  leading the charge in creating sustainable, community-driven urban spaces that empower
                  individuals and contribute to global development.
                </p>

                {/* Quote Box */}
                <div className="bg-[#FFFFFF1A] rounded-xl p-6 ">
                  <p className="text-blue-100 italic text-lg text-justify">
                    "True success isn't measured by what we build, but by the lives we touch and the
                    legacy we leave behind."
                  </p>
                </div>

                <p className="text-blue-50 leading-relaxed text-justify">
                  From modest beginnings to industry leadership, Dr. Mamata's entrepreneurial spirit has
                  shaped Dubai's real estate landscape through innovation, sustainability, and purpose-driven
                  development.
                </p>
              </div>

              {/* Right Column - Image */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-md">
                    <img
                      src={about}
                      alt="Dr. Mamata Dhiraj Jain with awards and achievements"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  {/* Decorative element */}
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-400 rounded-full opacity-20 -z-10"></div>
                  <div className="absolute -top-4 -left-4 w-32 h-32 bg-blue-300 rounded-full opacity-20 -z-10"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* professional  */}

      <section className="w-full py-16 px-6 sm:px-10 lg:px-20 bg-white">

        {/* Section Title */}
        <h2 className="text-center text-3xl sm:text-[50px] font-bold text-[#08368B] mb-14" style={{lineHeight: '45px'}}>
          Professional Recognition & Achievements
        </h2>

        {/* === Achievements Grid === */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">

          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img src={img1} alt="Published Author" className="w-full h-56 object-cover" />
            <div className="p-6">
              <h3 className="font-bold text-[#111111] text-xl mb-3">Published Author</h3>
              <ul className="text-[#111111] space-y-2 text-[16px] list-disc list-inside">
                <li>Zindagi: A Collection of Poems</li>
                <li>The A to Z of Dubai Real Estate</li>
                <li>FDI and Property Market Evolution</li>
              </ul>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img src={img2} alt="Award Winner" className="w-full h-56 object-cover" />
            <div className="p-6">
              <h3 className="font-bold text-[#111111] text-xl mb-3">Award Winner</h3>
              <ul className="text-[#111111] space-y-2 text-[16px] list-disc list-inside">
                <li>Indo Global Award 2025</li>
                <li>Shakti Award 2025</li>
                <li>Industry Recognition</li>
              </ul>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img src={img3} alt="Speaker & Host" className="w-full h-56 object-cover" />
            <div className="p-6">
              <h3 className="font-bold text-[#111111] text-xl mb-3">Speaker & Host</h3>
              <ul className="text-[#111111] space-y-2 text-[16px] list-disc list-inside">
                <li>TEDx Speaker</li>
                <li>The Mamata Show Podcast</li>
                <li>International Forums</li>
              </ul>
            </div>
          </div>

        </div>

        {/* === Divider Section Title === */}
        <h2 className="text-center text-3xl sm:text-[50px] font-bold text-[#08368B] mb-14">
          Areas Of Expertise
        </h2>

        {/* === Expertise Cards === */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* Expertise Card */}
          {/* Expertise Card */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-gradient-to-br from-[#06378D] to-[#008CFF] p-3 rounded-full flex items-center justify-center">
                <TrendingUp className="text-white w-6 h-6" />
              </div>
            </div>
            <h3 className="font-semibold text-lg">Real Estate Leadership</h3>

            <p className="text-gray-600 text-sm text-justify leading-relaxed">
              Managing Director of 1XL Infra & Real Estate Development LLC,
              leading eco-friendly development in Dubai.
            </p>
          </div>

          {/* Expertise Card */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-gradient-to-br from-[#06378D] to-[#008CFF] p-3 rounded-full flex items-center justify-center">
                <LucideStars className="text-white w-6 h-6" />
              </div>
            </div>
            <h3 className="font-semibold text-lg">PhD Expertise</h3>

            <p className="text-gray-600 text-sm text-justify leading-relaxed">
              Doctorate in FDI and Property Market Evolution, specializing in global
              real estate trends and investment strategies.
            </p>
          </div>

          {/* Expertise Card */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-gradient-to-br from-[#06378D] to-[#008CFF] p-3 rounded-full flex items-center justify-center">
                <Users className="text-white w-6 h-6" />
              </div>
            </div>
            <h3 className="font-semibold text-lg">Community Impact</h3>

            <p className="text-gray-600 text-sm text-justify leading-relaxed">
              Founder of Jainam Jivika Foundation, impacting 500+ lives through
              education, healthcare, and empowerment.
            </p>
          </div>

        </div>
      </section>

      {/* consultation topic */}
      {/* Consultation Topic Section */}
      <div id='topics'
        className="w-full flex items-center justify-center relative overflow-hidden 
             bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className="max-w-5xl w-full relative z-10 px-4 py-12">

          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Consultation Topics
            </h2>
            <p className="text-blue-100 text-lg max-w-3xl text-justify mx-auto">
              Choose your area of focus or explore multiple topics in your personalized sessions
            </p>
          </div>

          {/* Topics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topics.map((topic, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all 
                     duration-300 hover:-translate-y-2 transform"
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-gradient-to-br from-[#06378D] to-[#008CFF] 
                          rounded-xl flex items-center justify-center mb-6">
                  <topic.icon className="w-7 h-7 text-white stroke-[2]" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{topic.title}</h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed text-justify">{topic.description}</p>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* form */}
      {/* <div id='session' className="min-h-screen bg-white flex items-center justify-center p-4 md:p-8">
        <div className="max-w-4xl w-full lg:py-8">
         
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-[50px] font-bold text-[#08368B] mb-4">
              Tell me about your journey
            </h1>
            <p className="text-[#111111] text-[20px] max-w-3xl mx-auto">
              These details help me understand where you are now and where you want to go.
              Everything you share is confidential.
            </p>
          </div>

          
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10">
            <div className="space-y-6">
             
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-800 font-medium mb-2 text-sm">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="What should I call you?"
                    className="w-full px-4 py-3 bg-[#F3F3F5] border border-gray-200 rounded-xl 
      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
      transition-all placeholder:text-[#717182]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-800 font-medium mb-2 text-sm">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Where can I reach you?"
                    className="w-full px-4 py-3 bg-[#F3F3F5] border border-gray-200 rounded-xl 
      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
      transition-all placeholder:text-[#717182]"
                    required
                  />
                </div>
              </div>

              
              <div>
                <label className="block text-gray-800 font-medium mb-2 text-sm">
                  Where are you now? <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="currentSituation"
                  value={formData.currentSituation}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Briefly describe your current situation, business, or career stage..."
                  className="w-full px-4 py-3 bg-[#F3F3F5] border border-gray-200 rounded-xl 
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
    transition-all resize-none placeholder:text-[#717182]"
                  required
                />
              </div>

             
              <div>
                <label className="block text-gray-800 font-medium mb-2 text-sm">
                  Where do you want to be? <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="goals"
                  value={formData.goals}
                  onChange={handleChange}
                  rows="4"
                  placeholder="What would success look like for you in the next 6-12 months?"
                  className="w-full px-4 py-3 bg-[#F3F3F5] border border-gray-200 rounded-xl 
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
    transition-all resize-none placeholder:text-[#717182]"
                  required
                />
              </div>


             
              <div>
                <label className="block text-gray-800 font-medium mb-3 text-sm">
                  When do you want to start?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {timelineOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleTimelineSelect(option.value)}
                      className={`px-6 py-3 text-left text-[#08368B] border  rounded-lg font-medium transition-all ${formData.timeline === option.value
                        ? 'bg-blue-50 border-blue-600 text-blue-700'
                        : 'bg-white border-[#0047FF33] text-gray-700 hover:border-blue-300 hover:bg-blue-50/50'
                        }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

             
              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-b from-[#06378D] to-[#008CFF] hover:from-blue-700 hover:to-blue-800 text-white py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 text-lg mt-2"
              >
                Continue to Solutions
              </button>
            </div>
          </div>
        </div>
      </div> */}

      <section className="w-full py-16 bg-white">
        <div className="max-w-6xl mx-auto text-center px-4">
          {/* Heading */}
          <h2 className="text-3xl md:text-[50px] font-bold text-[#08368B]">
            Here Is How I Will Help You
          </h2>
          <p className="text-[#111111] mt-3 text-justify text-base md:text-[20px]">
            Based on what you have shared, here is the consultation structure I
            recommend for achieving your goals.
          </p>

          {/* Card Section */}
          <div className="mt-12 bg-[#0047FF0D] shadow-xl rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Left Content */}
            <div className="md:w-1/2 text-left">
              <h3 className="text-[24px] font-bold text-[#08368B] mb-4">
                My Approach
              </h3>
              <p className="text-[#111111] text-[18px] text-justify  leading-relaxed mb-4">
                I believe in actionable, personalized guidance. Our time together
                is not just about advice it is about creating a clear, executable
                plan tailored to your unique situation and goals.
              </p>
              <p className="text-[#111111] text-[18px] text-justify  leading-relaxed">
                With over 20 years of experience in real estate, sustainable
                development, and business mentorship, I have helped 500+ leaders
                transform their vision into measurable results.
              </p>
            </div>

            {/* Right Image */}
            <div className="md:w-1/2 flex justify-center">
              <img
                src={m}
                alt="Consultation"
                className="rounded-xl w-full max-w-[450px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      {/* <div className=" bg-[#0344DC0A] flex items-center justify-center p-4 md:p-12">
        <div className="max-w-6xl w-full space-y-14">

          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 text-center">
            Our Two-Session Journey
          </h2>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {sessions.map((session) => (
              <div
                key={session.number}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#06378D] to-[#008CFF] rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xl">
                      {session.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-[20px] text-[#111111]">
                      {session.title}
                    </h3>
                    <p className="text-[#111111] text-sm">
                      {session.duration}
                    </p>
                  </div>
                </div>

                <h4 className="text-lg font-semibold text-[#111111] mb-4">
                  {session.heading}
                </h4>

                <div className="space-y-3">
                  {session.items.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-[16px] h-[16px] text-blue-600 flex-shrink-0 mt-0.5" />
                      <p className="text-[#111111] text-[16px] leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div
            className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 md:p-12 shadow-2xl text-center bg-cover bg-center"
            style={{ backgroundImage: `url(${c})` }}
          >


            <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">
              Complete Consultation Package
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10 justify-items-center">
              {packageFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 w-full max-w-md"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>

                  <div className="text-left">
                    <h3 className="text-white font-semibold text-lg mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-blue-100 text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/20 pt-8">
              <div className="text-5xl md:text-[37px] font-bold text-white mb-2">
                ₹50,000
              </div>
              <p className="text-blue-100 text-base md:text-[24px">
                Complete 2-session package with follow-up support
              </p>
            </div>
          </div>

        </div>
      </div> */}



      {/* session */}
      {/* <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 md:p-8">
        <div className="max-w-6xl w-full">
          
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-[50px] font-bold text-[#08368B] mb-4">
              Let Us Schedule Your Session
            </h1>
            <p className="text-[#111111] text-[20px] max-w-2xl mx-auto">
              Choose a date and time that works best for you. You can reschedule
              anytime up to 24 hours before.
            </p>
          </div>

          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
             
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-900">
                    Select Your Date
                  </h3>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {dates.map((dateItem, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedDate(dateItem.date)}
                      className={`p-4 rounded-xl border-2 transition-all ${selectedDate === dateItem.date
                        ? 'bg-blue-50 border-blue-600 text-blue-700'
                        : index === 5
                          ? 'bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-white border-gray-200 text-gray-700 hover:border-blue-300 hover:bg-blue-50/50'
                        }`}
                      disabled={index === 5}
                    >
                      <div className="text-xs font-medium mb-1">{dateItem.day}</div>
                      <div className="text-sm font-semibold">{dateItem.date}</div>
                    </button>
                  ))}
                </div>
              </div>

             
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-900">
                    Select Your Time
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {times.map((timeItem, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedTime(timeItem.slot)}
                      className={`p-3 rounded-lg border-2 font-medium transition-all ${selectedTime === timeItem.slot
                        ? 'bg-blue-50 border-blue-600 text-blue-700'
                        : 'bg-white border-gray-200 text-gray-700 hover:border-blue-300 hover:bg-blue-50/50'
                        }`}
                    >
                      {timeItem.slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

           
            <div className="space-y-6">
              
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Your Consultation Details
                </h3>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">First Session Date</span>
                    <span className="font-medium text-gray-900">
                      {selectedDate || 'Not selected'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">Time</span>
                    <span className="font-medium text-gray-900">
                      {selectedTime || 'Not selected'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">Duration</span>
                    <span className="font-medium text-gray-900">60 minutes</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">Format</span>
                    <span className="font-medium text-gray-900">Google Meet</span>
                  </div>
                  <div className="flex justify-between items-center py-3 mt-2">
                    <span className="text-gray-900 font-semibold">Total Investment</span>
                    <span className="text-2xl font-bold text-blue-700">₹50,000</span>
                  </div>
                </div>
              </div>

              
              <div className="bg-blue-50 rounded-2xl p-6 shadow-md">
                <h4 className="font-semibold text-gray-900 mb-4">What happens next:</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">Instant booking confirmation via email</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">Pre-session questionnaire & preparation guide</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">Google Meet link 24 hours before session</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">Session recording & follow-up notes provided</p>
                  </div>
                </div>
              </div>

              
              <button
                onClick={handleConfirm}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-4 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 text-lg"
              >
                Confirm & Pay ₹50,000
              </button>

              
              <p className="text-center text-xs text-[#111111]">
                Secure payment • 48-hour cancellation policy • Reschedule anytime
              </p>
            </div>
          </div>
        </div>
      </div> */}

      {/* FAQ Section */}
      <div id="faqs" className="bg-[#0047FF0D] py-16 px-4 sm:px-6 md:px-8 text-black">
        <div className="max-w-4xl mx-auto">

          {/* Header */}
          <h2 className="text-[#08368B] text-center text-[32px] sm:text-[40px] md:text-[50px] font-bold mb-4 leading-tight">
            Frequently Asked Questions
          </h2>

          <p className="text-center text-[#111111] text-[20px] mb-10 sm:mb-12">
            Everything you need to know about the consultation process
          </p>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg"
              >

                {/* Question Button */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-5 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="cursor-pointer text-base sm:text-lg text-gray-900">
                    {faq.question}
                  </span>

                  <span className="cursor-pointer text-[#0A3B36] flex-shrink-0">
                    {openIndex === index ? (
                      <X className="w-6 h-6" />
                    ) : (
                      <Plus className="w-6 h-6" />
                    )}
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`transition-all duration-300 overflow-hidden ${openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                >
                  <div className="px-5 pb-5 pt-1">
                    <p className="text-gray-600 text-sm sm:text-base text-justify  leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <div id='session' className=" bg-[#F9F9F9] flex items-center justify-center py-12">
        <div className="max-w-5xl w-full">

          {/* CTA Card */}
          <div className="bg-gradient-to-br from-[#06378D] to-[#008CFF] rounded-3xl shadow-2xl p-6 sm:p-10 md:p-14 lg:p-16 text-center relative overflow-hidden">

            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-40 sm:w-56 md:w-64 h-40 sm:h-56 md:h-64 bg-blue-500 rounded-full opacity-20 blur-3xl translate-x-1/3 -translate-y-1/3"></div>
            <div className="absolute bottom-0 left-0 w-40 sm:w-56 md:w-64 h-40 sm:h-56 md:h-64 bg-blue-400 rounded-full opacity-20 blur-3xl -translate-x-1/3 translate-y-1/3"></div>

            <div className="relative z-10">

              {/* Icon */}
              <div className="flex justify-center mb-6 sm:mb-8">
                <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20flex items-center justify-center backdrop-blur-sm">
                  <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white stroke-[2]" />
                </div>
              </div>

              {/* Heading */}
              <h2  className="text-2xl sm:text-3xl md:text-4xl lg:text-[36px] font-bold text-white mb-4 sm:mb-6 leading-tight">
                Your Transformation Starts Here
              </h2>

              {/* Subheading */}
              <p className="text-base sm:text-lg md:text-xl text-blue-100 mb-8 sm:mb-10 max-w-3xl mx-auto leading-relaxed">
                Book your consultation today and step into purpose, profit, and positive impact.
              </p>

              {/* CTA Button */}
              <button
               onClick={() => (window.location.href = '/consultation/checkout?type=hardcopy')}

                className="bg-white  text-blue-700 font-semibold px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 text-base sm:text-lg inline-flex items-center gap-2 whitespace-normal text-center"
              >
                Book My Session With Dr. Mamata Jain
              </button>

            </div>
          </div>

        </div>
      </div>


      {/* footer */}
      <footer className="bg-[#FFFFFF] text-black">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
          {/* Logo Section - Full Width */}
          <div className="mb-8">
            <img
              src={logo}
              alt="1XL Infra Logo"
              className="h-6 w-auto"
            />

          </div>

          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* About the Book */}
            <div>
              <h3 className="text-[20px] font-bold mb-4 text-[#08368B]">About Consultant</h3>
              <p className="text-black text-[18px] leading-relaxed text-justify">
                Empowering visionaries to transform their goals into measurable impact.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-[20px] font-bold mb-4 text-[#08368B]">Quick Links</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.src}
                      className="text-black text-[18px] transition-all inline-block px-2 py-1 rounded-md hover:bg-white/10"
                    >
                      {link.link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-[20px] font-bold mb-4 text-[#08368B]">Legal</h3>
              <ul className="space-y-3">
                {[
                  { name: "Privacy Policy", path: "/consultation/privacy-policy" },
                  { name: "Terms & Conditions", path: "/consultation/terms" },
                  { name: "Return Policy", path: "/consultation/return-policy" },
                  { name: "Shipping Policy", path: "/consultation/shipping-policy" },
                  { name: "Cookie Policy", path: "/consultation/cookie-policy" },
                  { name: "Payment Policy", path: "/consultation/payment-policy" },
                ].map((item, idx) => (
                  <li key={idx}>
                    <a
                      href={item.path}
                      className="text-black hover:text-blue-500 text-[18px] transition-all inline-block px-2 py-1 rounded-md hover:bg-white/10"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>


            {/* Connect With Us */}
            <div>
              <h3 className="text-[20px] font-bold mb-4 text-[#08368B]">Connect With Us</h3>

              {/* Email */}
              <a
                href="mailto:support@1XL.com"
                className="flex items-center gap-2 text-black hover:text-blue-900 text-sm mb-6 group hover:bg-white/10"
                target="blank"
              >
                <svg
                  className="w-5 h-5 flex-shrink-0"
                  fill="none" npm
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="break-all text-[18px]">
                  support@1XL.com
                </span>
              </a>

              <div className="flex flex-nowrap gap-2 pb-2">
                <a
                  href="https://www.instagram.com/MamataJain1XL/"
                  className="relative group w-8 h-8 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Instagram"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Instagram
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                <a
                  href="https://www.linkedin.com/company/MamataJain1XL/"
                  className="relative group w-8 h-8 bg-[#0077b5] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="LinkedIn"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    LinkedIn
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>

                <a
                  href="https://www.facebook.com/MamataJain1XL/"
                  className="relative group w-8 h-8 bg-[#1877f2] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Facebook"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Facebook
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                <a
                  href="https://www.youtube.com/@MamataJain1XL"
                  className="relative group w-8 h-8 bg-[#ff0000] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="YouTube"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    YouTube
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>

                <a
                  href="https://x.com/MamataJain1XL"
                  className="relative group w-8 h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="X"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    X
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                <a
                  href="https://www.threads.com/@MamataJain1XL"
                  className="relative group w-8 h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Threads"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Threads
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="30"
                    height="30"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fill="#fff"
                      d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802c.756-1.081 1.753-1.502 3.132-1.502c.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137c0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994C1 2.034 4.482 0 8.044 0C9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79c0 4.143 2.254 6.343 5.63 6.343c2.777 0 4.847-1.443 4.847-3.556c0-1.438-1.208-2.127-1.27-2.127c-.236 1.234-.868 3.31-3.644 3.31c-1.618 0-3.013-1.118-3.013-2.582c0-2.09 1.984-2.847 3.55-2.847c.586 0 1.294.04 1.663.114c0-.637-.54-1.728-1.9-1.728c-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416c0 .878 1.043 1.168 1.6 1.168c1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"
                    />
                  </svg>
                </a>



                <a
                  href="https://www.pinterest.com/MamataJain1XL/"
                  className="relative group w-8 h-8 bg-[#e60023] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Pinterest"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Pinterest
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-black my-8"></div>

          {/* Copyright */}


          <p className="text-center text-black text-sm">
            © {new Date().getFullYear()}
            <a href="https://drmamatajain.com/" target="blank" className="hover:text-blue-900 cursor-pointer"> Dr Mamata Dhiraj Jain. </a>
            All Rights Reserved.
          </p>

        </div>
      </footer>

    </div>
  )
}

export default Consultation
