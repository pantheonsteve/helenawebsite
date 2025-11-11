import React, { useState } from 'react';
import { GraduationCap, Award, Users, CheckCircle, Mail, Phone, BookOpen, Target, Lightbulb, Menu, X } from 'lucide-react';

export default function EssayCoachingWebsite() {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', page: 'home' },
    { name: 'About', page: 'about' },
    { name: 'Services', page: 'services' },
    { name: 'Process', page: 'process' },
    { name: 'FAQ', page: 'faq' },
    { name: 'Contact', page: 'contact' }
  ];

  const NavBar = () => (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setCurrentPage('home')}>
            <BookOpen className="h-8 w-8 text-amber-400" />
            <span className="ml-2 text-xl font-bold">A Story Worth Telling</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navigation.map(item => (
              <button
                key={item.page}
                onClick={() => setCurrentPage(item.page)}
                className={`hover:text-amber-400 transition-colors ${
                  currentPage === item.page ? 'text-amber-400' : ''
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-800 px-4 py-4 space-y-2">
          {navigation.map(item => (
            <button
              key={item.page}
              onClick={() => {
                setCurrentPage(item.page);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-4 py-2 rounded hover:bg-slate-700 ${
                currentPage === item.page ? 'bg-slate-700 text-amber-400' : ''
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      )}
    </nav>
  );

  const HomePage = () => (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Help Your Student Tell Their Story
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-8">
              Expert college essay coaching from a 20-year veteran ELA teacher with proven results at top universities
            </p>
            <button
              onClick={() => setCurrentPage('contact')}
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg"
            >
              Schedule Free Consultation
            </button>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Your Partner in the College Application Journey
            </h2>
            <p className="text-lg text-slate-700 mb-6">
              With 20 years of experience as a high school English teacher and two master's degrees in education, 
              I've helped hundreds of students gain admission to their dream schools—including Ivy League universities, 
              Stanford, University of Oregon, and other highly competitive institutions.
            </p>
            <p className="text-lg text-slate-700 mb-8">
              I specialize in helping students discover their authentic voice and craft compelling narratives that 
              stand out to admissions officers. My approach focuses on coaching, not writing for students, ensuring 
              their essays truly reflect who they are.
            </p>
            <button
              onClick={() => setCurrentPage('about')}
              className="text-amber-600 hover:text-amber-700 font-semibold text-lg"
            >
              Learn More About My Approach →
            </button>
          </div>
        </div>
      </div>

      {/* Why Work With Me Section */}
      <div className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-slate-900 mb-16">Why Work With Me</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="bg-amber-100 rounded-full p-6">
                  <Award className="h-12 w-12 text-amber-600" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Proven Track Record</h3>
              <p className="text-slate-700">
                20+ years helping students gain admission to top universities including Ivy League schools
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="bg-amber-100 rounded-full p-6">
                  <GraduationCap className="h-12 w-12 text-amber-600" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Expert Guidance</h3>
              <p className="text-slate-700">
                Two master's degrees in education and deep expertise in what admissions officers look for
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="bg-amber-100 rounded-full p-6">
                  <Users className="h-12 w-12 text-amber-600" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Personalized Approach</h3>
              <p className="text-slate-700">
                One-on-one coaching tailored to each student's unique story, interests, and goals
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Overview */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-slate-900 mb-16">How I Can Help</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border-2 border-slate-200 rounded-lg p-8 hover:border-amber-400 transition-colors">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Single Session</h3>
              <p className="text-3xl font-bold text-amber-600 mb-4">$125</p>
              <p className="text-slate-700 mb-6">Perfect for targeted feedback on a specific essay</p>
              <ul className="text-slate-600 space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>One 60-minute session</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Detailed feedback</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Email follow-up</span>
                </li>
              </ul>
            </div>

            <div className="border-2 border-amber-400 rounded-lg p-8 shadow-lg transform scale-105">
              <div className="bg-amber-500 text-white text-sm font-bold px-3 py-1 rounded-full inline-block mb-4">
                MOST POPULAR
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Essay Development</h3>
              <p className="text-3xl font-bold text-amber-600 mb-4">$500</p>
              <p className="text-slate-700 mb-6">Complete support for one essay from start to finish</p>
              <ul className="text-slate-600 space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Four 60-minute sessions</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Brainstorming to final draft</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Email support between sessions</span>
                </li>
              </ul>
            </div>

            <div className="border-2 border-slate-200 rounded-lg p-8 hover:border-amber-400 transition-colors">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Complete Application</h3>
              <p className="text-3xl font-bold text-amber-600 mb-4">$1,200</p>
              <p className="text-slate-700 mb-6">Full application season support for multiple essays</p>
              <ul className="text-slate-600 space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Ten 60-minute sessions</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Common App + 5 supplementals</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Ongoing email support</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="text-center mt-12">
            <button
              onClick={() => setCurrentPage('services')}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-3 rounded-lg transition-colors"
            >
              View All Services & Pricing
            </button>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-slate-900 mb-16">What Students & Parents Say</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <p className="text-slate-700 italic mb-4">
                "Helena helped me find my voice and tell my story in a way I never thought possible. 
                Her guidance was invaluable in crafting essays that truly reflected who I am. 
                I'm now attending Yale thanks to her coaching."
              </p>
              <p className="text-slate-900 font-semibold">— Sarah M., Class of 2024</p>
              <p className="text-slate-600 text-sm">Now attending Yale University</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <p className="text-slate-700 italic mb-4">
                "As a parent, I was amazed at how Helena brought out the best in my son. 
                She didn't write his essays for him—she helped him discover his own compelling narrative. 
                He was accepted to his top three choices."
              </p>
              <p className="text-slate-900 font-semibold">— Patricia L., Parent</p>
              <p className="text-slate-600 text-sm">Student attending Stanford University</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <p className="text-slate-700 italic mb-4">
                "I was completely stuck on my Common App essay. Helena's structured approach helped me 
                organize my thoughts and create something I'm truly proud of. Her feedback was always 
                constructive and encouraging."
              </p>
              <p className="text-slate-900 font-semibold">— Marcus J., Class of 2023</p>
              <p className="text-slate-600 text-sm">Now attending University of Oregon</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <p className="text-slate-700 italic mb-4">
                "Working with Helena gave my daughter the confidence she needed. She learned skills 
                that will serve her well beyond college applications. Worth every penny."
              </p>
              <p className="text-slate-900 font-semibold">— Robert K., Parent</p>
              <p className="text-slate-600 text-sm">Student attending Columbia University</p>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="py-20 bg-amber-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-slate-800 mb-8">
            Schedule a free 20-minute consultation to discuss your student's needs and goals. 
            No obligation—just a chance to see if we're a good fit.
          </p>
          <button
            onClick={() => setCurrentPage('contact')}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg"
          >
            Schedule Consultation
          </button>
          <p className="text-slate-700 mt-6">
            Or email me at <a href="mailto:helena@essayarchitects.com" className="underline">helena@essayarchitects.com</a> | 
            Call <a href="tel:617-555-0123" className="underline">617-555-0123</a>
          </p>
        </div>
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-slate-900 mb-12 text-center">About Helena Bresnick</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <div className="md:flex gap-8 items-start">
            <div className="md:w-1/3 mb-6 md:mb-0">
              <div className="bg-slate-200 rounded-lg h-64 flex items-center justify-center">
                <Users className="h-24 w-24 text-slate-400" />
              </div>
              <p className="text-center text-sm text-slate-600 mt-2">[Professional Photo]</p>
            </div>
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Background & Experience</h2>
              <p className="text-slate-700 mb-4">
                For the past 20 years, I've been a high school English Language Arts teacher at a prestigious 
                public school district, working with college-bound students who aspire to attend the most competitive 
                universities in the country.
              </p>
              <p className="text-slate-700 mb-4">
                I hold two master's degrees in education and have dedicated my career to helping students become 
                confident, effective writers and communicators. What started as after-school help for my own students 
                has evolved into a passion for guiding young people through one of the most important writing tasks 
                of their lives: the college essay.
              </p>
              <p className="text-slate-700">
                Students I've coached have been accepted to Ivy League universities, Stanford, University of Oregon, 
                MIT, and many other highly competitive institutions. But more importantly, they've developed writing 
                skills and self-confidence that serve them well beyond the application process.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">How I Work With Students</h2>
          <p className="text-slate-700 mb-6">
            I believe every student has a unique story worth telling. My role is to help students discover that story 
            and present it authentically and compellingly. I don't write essays for students—instead, I guide them 
            through a structured process of:
          </p>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-amber-100 rounded-full p-3">
                  <Lightbulb className="h-6 w-6 text-amber-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Discovery</h3>
                <p className="text-slate-700">
                  Exploring experiences, values, and themes that make each student unique
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-amber-100 rounded-full p-3">
                  <BookOpen className="h-6 w-6 text-amber-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Development</h3>
                <p className="text-slate-700">
                  Crafting strong narratives with clear structure and compelling storytelling
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-amber-100 rounded-full p-3">
                  <Target className="h-6 w-6 text-amber-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Refinement</h3>
                <p className="text-slate-700">
                  Polishing language, strengthening voice, and maximizing impact
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-amber-100 rounded-full p-3">
                  <Award className="h-6 w-6 text-amber-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Confidence</h3>
                <p className="text-slate-700">
                  Building writing skills that serve students beyond college applications
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">What Makes My Coaching Different</h2>
          <ul className="space-y-4 text-slate-700">
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
              <span>
                <strong>Authentic Voice, Not Formulas:</strong> I help students tell their unique stories, 
                not follow templates
              </span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
              <span>
                <strong>Insider Knowledge:</strong> Deep understanding of what admissions officers look for
              </span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
              <span>
                <strong>Narrative Expertise:</strong> 20 years of teaching storytelling and writing craft
              </span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
              <span>
                <strong>Supportive Environment:</strong> Building confidence while providing honest, constructive feedback
              </span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
              <span>
                <strong>Proven Results:</strong> Track record across diverse student backgrounds and interests
              </span>
            </li>
          </ul>
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => setCurrentPage('contact')}
            className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Schedule Your Free Consultation
          </button>
        </div>
      </div>
    </div>
  );

  const ServicesPage = () => (
    <div className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-slate-900 mb-6 text-center">Services & Pricing</h1>
        <p className="text-xl text-slate-700 text-center mb-16 max-w-3xl mx-auto">
          Choose the package that best fits your student's needs and timeline. All packages include personalized, 
          one-on-one coaching focused on developing authentic, compelling essays.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Single Session</h2>
            <p className="text-4xl font-bold text-amber-600 mb-6">$125</p>
            <p className="text-slate-700 mb-6">
              Perfect for students who need targeted help on a specific essay or just want to get started.
            </p>
            <h3 className="font-bold text-slate-900 mb-3">What's Included:</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">One 60-minute virtual or in-person session</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Review of one essay draft or brainstorming</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Detailed feedback and revision suggestions</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Brief email follow-up (one round)</span>
              </li>
            </ul>
            <p className="text-sm text-slate-600 italic">Best for self-directed students needing expert feedback</p>
          </div>

          <div className="bg-white rounded-lg shadow-xl p-8 border-4 border-amber-400 transform md:scale-105">
            <div className="bg-amber-500 text-white text-sm font-bold px-3 py-1 rounded-full inline-block mb-4">
              MOST POPULAR
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Essay Development Package</h2>
            <p className="text-4xl font-bold text-amber-600 mb-2">$500</p>
            <p className="text-sm text-slate-600 mb-6">(4 sessions - saves $100)</p>
            <p className="text-slate-700 mb-6">
              Comprehensive support for developing one strong essay from concept to final draft.
            </p>
            <h3 className="font-bold text-slate-900 mb-3">What's Included:</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Four 60-minute sessions over 4-6 weeks</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Initial brainstorming and topic selection</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Outline development</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Review of 2-3 drafts with detailed feedback</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Final polish and proofreading</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Email support between sessions</span>
              </li>
            </ul>
            <p className="text-sm text-slate-600 italic">Best for Common App personal statement development</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Complete Application Package</h2>
            <p className="text-4xl font-bold text-amber-600 mb-2">$1,200</p>
            <p className="text-sm text-slate-600 mb-6">(10 sessions - saves $250)</p>
            <p className="text-slate-700 mb-6">
              Full support throughout the entire essay writing process for multiple applications.
            </p>
            <h3 className="font-bold text-slate-900 mb-3">What's Included:</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Ten 60-minute sessions throughout application season</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Common App personal statement (brainstorm to final)</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Up to 5 supplemental essays for different colleges</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Strategic guidance on essay themes across applications</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Review of multiple drafts for each essay</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Ongoing email support throughout application season</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Final review of all essays before submission</span>
              </li>
            </ul>
            <p className="text-sm text-slate-600 italic">Best for students applying to highly competitive schools</p>
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Add-On Services</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Additional Essay Review</h3>
              <p className="text-slate-700">$75 per supplemental essay (for package clients)</p>
              <p className="text-slate-700">$100 per supplemental essay (for non-package clients)</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Rush Service (48-hour turnaround)</h3>
              <p className="text-slate-700">Add $50 to any single session or essay review</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Scholarship Essay Support</h3>
              <p className="text-slate-700">$125 per hour (single sessions)</p>
              <p className="text-slate-700">Package rates available for multiple scholarship applications</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Payment & Policies</h2>
          <div className="space-y-4 text-slate-700">
            <div>
              <h3 className="font-bold text-slate-900 mb-2">Payment Methods:</h3>
              <p>Venmo, Zelle, check, or credit card (via Square)</p>
              <p>Package payments can be split: 50% upfront, 50% at midpoint</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-2">Scheduling:</h3>
              <p>Sessions are 60 minutes, conducted via Zoom or in-person (Boston area)</p>
              <p>Evening and weekend availability</p>
              <p>24-hour cancellation notice required for rescheduling</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-2">Session Notes:</h3>
              <p>All sessions focus on coaching and feedback, not writing for students</p>
              <p>Students should come prepared with drafts or brainstorming notes</p>
              <p>Parents welcome to join first session; subsequent sessions typically student-only for best results</p>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 rounded-lg p-8 border-2 border-amber-200">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-slate-900 mb-2">When should we start?</h3>
              <p className="text-slate-700">
                Ideally, students should begin working on essays in summer before senior year (July-August) for Early 
                Decision/Action deadlines, or by September for Regular Decision.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-2">Do you write the essays for students?</h3>
              <p className="text-slate-700">
                No. My approach is to coach students to find their own authentic voice and tell their story effectively. 
                I provide guidance, feedback, and structure, but the writing must be the student's own work.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-2">What's your success rate?</h3>
              <p className="text-slate-700">
                In 20 years of teaching, I've helped hundreds of students gain admission to top universities including 
                Ivy League schools, Stanford, University of Oregon, and many other competitive institutions. However, 
                essays are just one part of the application, and admission depends on many factors.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-2">What if my student needs more sessions?</h3>
              <p className="text-slate-700">
                Additional sessions can be added at $125/hour. We'll discuss progress at our midpoint to determine 
                if additional support would be beneficial.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => setCurrentPage('contact')}
            className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Schedule Your Free Consultation
          </button>
        </div>
      </div>
    </div>
  );

  const ProcessPage = () => (
    <div className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-slate-900 mb-6 text-center">How It Works</h1>
        <p className="text-xl text-slate-700 text-center mb-16 max-w-3xl mx-auto">
          My coaching process is designed to bring out your student's authentic voice and create compelling essays 
          that stand out to admissions officers.
        </p>

        <div className="space-y-12 mb-16">
          <div className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="bg-amber-500 text-white font-bold rounded-full w-12 h-12 flex items-center justify-center text-xl">
                1
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">Free Consultation (20 minutes)</h2>
              <p className="text-slate-700">
                We'll discuss your student's goals, timeline, essay topics being considered, and which package is the 
                best fit. This is a no-pressure conversation to see if we're a good match.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="bg-amber-500 text-white font-bold rounded-full w-12 h-12 flex items-center justify-center text-xl">
                2
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">Initial Assessment</h2>
              <p className="text-slate-700">
                Student completes a brief intake form about interests, activities, and initial essay ideas. 
                This helps me understand their background and what makes them unique.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="bg-amber-500 text-white font-bold rounded-full w-12 h-12 flex items-center justify-center text-xl">
                3
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">First Session - Discovery</h2>
              <p className="text-slate-700">
                We begin with brainstorming and topic exploration. Students often come with ideas, but we work 
                together to find the most compelling angle that showcases their authentic self.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="bg-amber-500 text-white font-bold rounded-full w-12 h-12 flex items-center justify-center text-xl">
                4
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">Drafting & Feedback Cycle</h2>
              <p className="text-slate-700">
                Students write drafts between sessions. I provide detailed, constructive feedback that guides revision 
                without rewriting their work. We focus on structure, voice, and impact.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="bg-amber-500 text-white font-bold rounded-full w-12 h-12 flex items-center justify-center text-xl">
                5
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">Polish & Finalize</h2>
              <p className="text-slate-700">
                We refine language, strengthen structure, and ensure the essay authentically represents the student's 
                voice. The final product is something they can be proud of.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="bg-amber-500 text-white font-bold rounded-full w-12 h-12 flex items-center justify-center text-xl">
                6
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">Submission Support</h2>
              <p className="text-slate-700">
                Final review before students submit, with encouragement and confidence-building. I'm here to support 
                them through the entire process.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Timeline Recommendations</h2>
          
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                For Early Decision/Early Action (November deadlines):
              </h3>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Start in July-August</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Complete Common App essay by September</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Work on supplemental essays in September-October</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                For Regular Decision (January deadlines):
              </h3>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Start by September</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Complete Common App essay by October-November</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Supplemental essays November-December</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-slate-900 mb-3">For Rolling Admissions:</h3>
              <p className="text-slate-700">
                Earlier is better—start as soon as possible in junior or senior year
              </p>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 rounded-lg p-8 border-2 border-amber-200 mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">What to Expect in Sessions</h2>
          <ul className="space-y-3 text-slate-700">
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-amber-600 mr-2 mt-1 flex-shrink-0" />
              <span>Sessions are conversational and collaborative</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-amber-600 mr-2 mt-1 flex-shrink-0" />
              <span>Students should come prepared with drafts or notes to discuss</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-amber-600 mr-2 mt-1 flex-shrink-0" />
              <span>I provide specific, actionable feedback</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-amber-600 mr-2 mt-1 flex-shrink-0" />
              <span>We focus on big-picture structure first, then refine language</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-amber-600 mr-2 mt-1 flex-shrink-0" />
              <span>Students do all the writing—I guide and coach</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-amber-600 mr-2 mt-1 flex-shrink-0" />
              <span>Email support between sessions for quick questions</span>
            </li>
          </ul>
        </div>

        <div className="text-center">
          <button
            onClick={() => setCurrentPage('contact')}
            className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Ready to Begin? Schedule Your Consultation
          </button>
        </div>
      </div>
    </div>
  );

  const FAQPage = () => (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-slate-900 mb-6 text-center">Frequently Asked Questions</h1>
        <p className="text-xl text-slate-700 text-center mb-16">
          Common questions from students and parents about the college essay coaching process
        </p>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-3">When should my student start working on college essays?</h2>
            <p className="text-slate-700">
              Ideally, summer before senior year (July-August) for early deadlines. September is fine for regular 
              decision, but earlier reduces stress and allows more time for thoughtful revision.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-3">Do you write the essays for students?</h2>
            <p className="text-slate-700">
              No. I coach students to write their own essays. Admissions officers can tell when essays aren't authentic, 
              and it's also unethical. My job is to help students find and express their own voice effectively. The final 
              essay must be entirely their work.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-3">How many sessions does a typical student need?</h2>
            <p className="text-slate-700">
              Most students working on just their Common App essay need 4-5 sessions. Students applying to multiple 
              competitive schools often benefit from the 10-session package to cover supplemental essays. It depends 
              on the student's writing comfort level and number of essays needed.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-3">Can parents attend sessions?</h2>
            <p className="text-slate-700">
              Parents are welcome at the first session to understand the process. After that, I typically work one-on-one 
              with students, as they tend to be more open and authentic without parents present. I'm happy to provide 
              updates to parents separately.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-3">What if my student is a reluctant writer?</h2>
            <p className="text-slate-700">
              That's common! I specialize in helping students who feel intimidated by the essay process. We break it 
              down into manageable steps, and I provide structure and encouragement along the way. Many of my most 
              successful students started out feeling uncertain about their writing.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-3">Do you guarantee admission to specific schools?</h2>
            <p className="text-slate-700">
              No one can guarantee college admissions—it depends on many factors beyond essays (grades, test scores, 
              extracurriculars, etc.). However, I do guarantee that your student will have the strongest possible essays 
              representing their authentic self, which is what admissions officers want to see.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-3">What's your cancellation policy?</h2>
            <p className="text-slate-700">
              Sessions require 24-hour notice to reschedule. Package sessions that are cancelled with proper notice can 
              be rescheduled. Single sessions are non-refundable once scheduled, but can be rescheduled with adequate notice.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-3">Do you offer financial aid or sliding scale pricing?</h2>
            <p className="text-slate-700">
              I occasionally offer reduced rates for students from underrepresented backgrounds. Please reach out to 
              discuss your situation—I want to make quality essay coaching accessible.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-3">Can my student work with you if they attend a different school district?</h2>
            <p className="text-slate-700">
              Absolutely! I work with students virtually from anywhere, and in-person for students in the Boston area. 
              My virtual sessions are just as effective as in-person coaching.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-3">What if my student needs help with scholarship essays too?</h2>
            <p className="text-slate-700">
              I'm happy to help! Scholarship essays are an add-on service at $125/hour, or discounted rates for package 
              clients. Many scholarship essays can build on themes from college application essays.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-3">How do sessions work—are they virtual or in-person?</h2>
            <p className="text-slate-700">
              I offer both! Virtual sessions via Zoom work great for most students and offer scheduling flexibility. 
              In-person sessions are available for students in the Boston area. Either format is equally effective.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-3">What if my student needs more than the package includes?</h2>
            <p className="text-slate-700">
              Additional sessions can be added at $125/hour. We'll discuss progress at the midpoint to determine if 
              additional support would be beneficial. I'm always transparent about what I think students need.
            </p>
          </div>
        </div>

        <div className="text-center mt-12 bg-amber-50 rounded-lg p-8 border-2 border-amber-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Still Have Questions?</h2>
          <p className="text-slate-700 mb-6">
            Schedule a free 20-minute consultation to discuss your specific situation and see if we're a good fit.
          </p>
          <button
            onClick={() => setCurrentPage('contact')}
            className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Schedule Free Consultation
          </button>
        </div>
      </div>
    </div>
  );

  const ContactPage = () => (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-slate-900 mb-6 text-center">Get Started Today</h1>
        <p className="text-xl text-slate-700 text-center mb-16">
          Ready to help your student craft compelling college essays? Let's schedule your free consultation.
        </p>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-amber-100 rounded-full p-3 flex-shrink-0">
                  <Mail className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Email</h3>
                  <a href="mailto:helena@essayarchitects.com" className="text-amber-600 hover:text-amber-700">
                    helena@essayarchitects.com
                  </a>
                  <p className="text-sm text-slate-600 mt-1">I typically respond within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-amber-100 rounded-full p-3 flex-shrink-0">
                  <Phone className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Phone</h3>
                  <a href="tel:617-555-0123" className="text-amber-600 hover:text-amber-700">
                    617-555-0123
                  </a>
                  <p className="text-sm text-slate-600 mt-1">Leave a voicemail and I'll call back</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-amber-100 rounded-full p-3 flex-shrink-0">
                  <GraduationCap className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Location</h3>
                  <p className="text-slate-700">Virtual sessions nationwide</p>
                  <p className="text-slate-700">In-person in Boston area</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-slate-50 rounded-lg">
              <h3 className="font-bold text-slate-900 mb-3">Free 20-Minute Consultation</h3>
              <p className="text-slate-700 mb-4">
                Not sure where to start? Schedule a free consultation to discuss:
              </p>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Your student's goals and timeline</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Which package is the best fit</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                  <span>Any questions you have about the process</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Send Me a Message</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-slate-700 font-semibold mb-2">Student Name *</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="Student's name"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-2">Parent Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="Your name (if applicable)"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-2">Email *</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="(617) 555-0123"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-2">Grade Level *</label>
                <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500">
                  <option>Select grade level</option>
                  <option>11th Grade (Junior)</option>
                  <option>12th Grade (Senior)</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-2">Application Timeline *</label>
                <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500">
                  <option>Select timeline</option>
                  <option>Early Decision/Early Action (November)</option>
                  <option>Regular Decision (January)</option>
                  <option>Rolling Admissions</option>
                  <option>Not sure yet</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-2">Message / Questions</label>
                <textarea
                  rows="4"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="Tell me a bit about what you're looking for..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-6 py-3 rounded-lg transition-colors"
              >
                Send Message
              </button>

              <p className="text-sm text-slate-600 text-center">
                I typically respond within 24 hours during business days
              </p>
            </form>
          </div>
        </div>

        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Help Your Student Succeed?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Let's work together to create essays that open doors to your student's dream schools.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:helena@essayarchitects.com"
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8 py-3 rounded-lg transition-colors inline-block"
            >
              Email Me
            </a>
            <a
              href="tel:617-555-0123"
              className="bg-white hover:bg-slate-100 text-slate-900 font-bold px-8 py-3 rounded-lg transition-colors inline-block"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );

  const Footer = () => (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center mb-4">
              <BookOpen className="h-8 w-8 text-amber-400" />
              <span className="ml-2 text-xl font-bold">A Story Worth Telling</span>
            </div>
            <p className="text-slate-400">
              Expert college essay coaching from a 20-year veteran ELA teacher
            </p>
            <div className="mt-4">
              <p className="text-slate-400">helena@essayarchitects.com</p>
              <p className="text-slate-400">617-555-0123</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navigation.map(item => (
                <li key={item.page}>
                  <button
                    onClick={() => setCurrentPage(item.page)}
                    className="text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Get Started</h3>
            <button
              onClick={() => setCurrentPage('contact')}
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-6 py-3 rounded-lg transition-colors inline-block"
            >
              Schedule Free Consultation
            </button>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>&copy; 2025 A Story Worth Telling | Helena Bresnick College Essay Coaching</p>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'services' && <ServicesPage />}
      {currentPage === 'process' && <ProcessPage />}
      {currentPage === 'faq' && <FAQPage />}
      {currentPage === 'contact' && <ContactPage />}
      
      <Footer />
    </div>
  );
}