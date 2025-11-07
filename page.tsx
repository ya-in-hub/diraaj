'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ThemeToggle } from '@/components/theme-toggle'
import { CookieConsent } from '@/components/cookie-consent'
import { AdminPopup } from '@/components/admin-popup'
import { MarketTicker } from '@/components/market-ticker'
import { 
  TrendingUp, 
  Shield, 
  Users, 
  Globe, 
  BarChart3, 
  Award,
  Phone,
  Mail,
  Calendar,
  CheckCircle,
  ArrowRight,
  Star,
  Building2,
  Target,
  Zap,
  Menu,
  X
} from 'lucide-react'

export default function Home() {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })
  
  const [callForm, setCallForm] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    timezone: '',
    message: ''
  })
  
  const [subscriptionForm, setSubscriptionForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    investmentAmount: '',
    experience: '',
    riskTolerance: '',
    investmentGoals: '',
    additionalInfo: ''
  })

  const [isLoading, setIsLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      })
      
      if (response.ok) {
        setShowSuccess(true)
        setContactForm({ name: '', email: '', company: '', message: '' })
        setTimeout(() => setShowSuccess(false), 3000)
        // Send email notification
        await sendEmailNotification(contactForm, 'contact')
      }
    } catch (error) {
      console.error('Error submitting contact form:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCallSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      const response = await fetch('/api/call-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(callForm)
      })
      
      if (response.ok) {
        setShowSuccess(true)
        setCallForm({ name: '', email: '', company: '', phone: '', preferredDate: '', preferredTime: '', timezone: '', message: '' })
        setTimeout(() => setShowSuccess(false), 3000)
        // Send email notification
        await sendEmailNotification(callForm, 'call')
      }
    } catch (error) {
      console.error('Error booking call:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubscriptionSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      const response = await fetch('/api/investor-subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(subscriptionForm)
      })
      
      if (response.ok) {
        setShowSuccess(true)
        setSubscriptionForm({ fullName: '', email: '', phone: '', company: '', investmentAmount: '', experience: '', riskTolerance: '', investmentGoals: '', additionalInfo: '' })
        setTimeout(() => setShowSuccess(false), 3000)
        // Send email notification
        await sendEmailNotification(subscriptionForm, 'subscription')
      }
    } catch (error) {
      console.error('Error submitting subscription:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const sendEmailNotification = async (formData: any, type: 'contact' | 'call' | 'subscription') => {
    try {
      // In a real implementation, you would use a service like EmailJS, SendGrid, or Resend
      // For now, we'll just log the email that would be sent
      console.log('Email notification from rindexial@gmail.com:', {
        to: formData.email,
        type,
        data: formData
      })
    } catch (error) {
      console.error('Error sending email notification:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-gray-900 dark:to-gray-800">
      {/* Market Ticker */}
      <MarketTicker />
      
      {/* Success Message */}
      {showSuccess && (
        <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-slide-in-up">
          <CheckCircle className="inline-block w-5 h-5 mr-2" />
          Submitted successfully!
        </div>
      )}

      {/* Navigation */}
      <nav className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              className="flex items-center space-x-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <TrendingUp className="h-8 w-8 text-blue-600 animate-pulse-slow" />
              <span className="text-xl font-bold text-gray-900 dark:text-white">PropTrade Capital</span>
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#about" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition hover-lift">About</a>
              <a href="#services" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition hover-lift">Services</a>
              <a href="#statistics" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition hover-lift">Performance</a>
              <a href="#contact" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition hover-lift">Contact</a>
              <a href="#invest" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition hover-lift">Invest With Us</a>
              <ThemeToggle />
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-2">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
          
          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <motion.div 
              className="md:hidden py-4 border-t"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="flex flex-col space-y-2">
                <a href="#about" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition py-2">About</a>
                <a href="#services" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition py-2">Services</a>
                <a href="#statistics" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition py-2">Performance</a>
                <a href="#contact" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition py-2">Contact</a>
                <a href="#invest" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition py-2">Invest With Us</a>
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-background relative py-20 px-4 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-4 bg-blue-600 text-white hover-scale animate-pulse-slow">Since 2019</Badge>
            </motion.div>
            <motion.h1 
              className="text-4xl md:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Elite Proprietary Trading
              <span className="text-blue-400"> Firm</span>
            </motion.h1>
            <motion.p 
              className="text-xl mb-8 max-w-3xl mx-auto text-gray-200"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Join the ranks of successful traders with our cutting-edge technology, 
              comprehensive risk management, and unparalleled capital support.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 hover-glow hover-scale">
                Start Trading Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" variant="outline" className="bg-white/10 text-white border-white hover:bg-white hover:text-gray-900 hover-scale">
                    Book a Consultation
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Book a Consultation Call</DialogTitle>
                    <DialogDescription>
                      Schedule a call with our trading experts to discuss your goals
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleCallSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="call-name">Name *</Label>
                        <Input
                          id="call-name"
                          value={callForm.name}
                          onChange={(e) => setCallForm({...callForm, name: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="call-email">Email *</Label>
                        <Input
                          id="call-email"
                          type="email"
                          value={callForm.email}
                          onChange={(e) => setCallForm({...callForm, email: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="call-phone">Phone *</Label>
                        <Input
                          id="call-phone"
                          value={callForm.phone}
                          onChange={(e) => setCallForm({...callForm, phone: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="call-company">Company</Label>
                        <Input
                          id="call-company"
                          value={callForm.company}
                          onChange={(e) => setCallForm({...callForm, company: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="call-date">Preferred Date *</Label>
                        <Input
                          id="call-date"
                          type="date"
                          value={callForm.preferredDate}
                          onChange={(e) => setCallForm({...callForm, preferredDate: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="call-time">Preferred Time *</Label>
                        <Input
                          id="call-time"
                          type="time"
                          value={callForm.preferredTime}
                          onChange={(e) => setCallForm({...callForm, preferredTime: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="call-message">Additional Message</Label>
                      <Textarea
                        id="call-message"
                        value={callForm.message}
                        onChange={(e) => setCallForm({...callForm, message: e.target.value})}
                      />
                    </div>
                    <Button type="submit" disabled={isLoading} className="w-full">
                      {isLoading ? 'Booking...' : 'Book Call'}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="statistics" className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Proven Track Record</h2>
            <p className="text-gray-600 dark:text-gray-300">Numbers that speak for themselves</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { value: '$2.5B+', label: 'Trading Volume', color: 'text-blue-600', delay: 0.1 },
              { value: '87%', label: 'Success Rate', color: 'text-green-600', delay: 0.2 },
              { value: '500+', label: 'Active Traders', color: 'text-purple-600', delay: 0.3 },
              { value: '45%', label: 'Avg. Annual Return', color: 'text-orange-600', delay: 0.4 }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: stat.delay }}
                viewport={{ once: true }}
              >
                <Card className="text-center hover-lift hover-glow">
                  <CardContent className="pt-6">
                    <div className={`text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                    <p className="text-gray-600 dark:text-gray-300">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Why Choose PropTrade Capital?
              </h2>
              <div className="space-y-4">
                {[
                  { icon: Shield, title: 'Risk Management', desc: 'Advanced risk protocols protect both traders and capital' },
                  { icon: Zap, title: 'Cutting-Edge Technology', desc: 'State-of-the-art trading infrastructure and analytics' },
                  { icon: Users, title: 'Expert Support', desc: '24/7 support from experienced trading professionals' },
                  { icon: Target, title: 'Performance-Based', desc: 'Focus on results with transparent profit sharing' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start space-x-3 hover-lift p-3 rounded-lg"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <item.icon className="h-6 w-6 text-blue-600 mt-1 animate-pulse-slow" />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg hover-lift"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Award, number: '50+', label: 'Industry Awards', color: 'text-yellow-500' },
                  { icon: Globe, number: '25+', label: 'Countries', color: 'text-blue-500' },
                  { icon: Building2, number: '8', label: 'Office Locations', color: 'text-green-500' },
                  { icon: BarChart3, number: '15+', label: 'Trading Desks', color: 'text-purple-500' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="text-center hover-scale"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <item.icon className={`h-12 w-12 ${item.color} mx-auto mb-2 animate-float`} />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{item.number}</div>
                    <p className="text-gray-600 dark:text-gray-300">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Trading Programs</h2>
            <p className="text-gray-600 dark:text-gray-300">Choose the path that fits your trading style</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Star,
                title: 'Starter Program',
                desc: 'Perfect for emerging traders',
                price: '$50,000',
                features: ['Up to $50K trading capital', '70% profit split', 'Basic risk management', 'Weekly performance reviews'],
                popular: false
              },
              {
                icon: Award,
                title: 'Professional Program',
                desc: 'For experienced traders',
                price: '$250,000',
                features: ['Up to $250K trading capital', '80% profit split', 'Advanced risk tools', 'Daily coaching sessions'],
                popular: true
              },
              {
                icon: TrendingUp,
                title: 'Elite Program',
                desc: 'For top-tier performers',
                price: '$1,000,000+',
                features: ['Up to $1M+ trading capital', '90% profit split', 'Premium analytics suite', 'Dedicated risk manager'],
                popular: false
              }
            ].map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className={`hover-lift hover-glow ${program.popular ? 'border-blue-200 dark:border-blue-800 ring-2 ring-blue-500' : ''}`}>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <program.icon className={`h-5 w-5 mr-2 ${program.popular ? 'text-blue-500' : 'text-yellow-500'}`} />
                      {program.title}
                      {program.popular && <Badge className="ml-2 bg-blue-500">Popular</Badge>}
                    </CardTitle>
                    <CardDescription>{program.desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold mb-4">{program.price}</div>
                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                      {program.features.map((feature, idx) => (
                        <li key={idx}>• {feature}</li>
                      ))}
                    </ul>
                    <Button className={`w-full mt-4 hover-scale ${program.popular ? 'bg-blue-600 hover:bg-blue-700' : ''}`}>
                      Get Started
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Get In Touch</h2>
            <p className="text-gray-600 dark:text-gray-300">Ready to start your trading journey?</p>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="hover-lift">
                <CardHeader>
                  <CardTitle>Send us a Message</CardTitle>
                  <CardDescription>We'll get back to you within 24 hours</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="company">Company</Label>
                      <Input
                        id="company"
                        value={contactForm.company}
                        onChange={(e) => setContactForm({...contactForm, company: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        value={contactForm.message}
                        onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                        required
                      />
                    </div>
                    <Button type="submit" disabled={isLoading} className="w-full hover-scale">
                      {isLoading ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="hover-lift">
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                  <CardDescription>Reach out to us directly</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { icon: Phone, title: 'Phone', desc: '+1 (555) 123-4567' },
                    { icon: Mail, title: 'Email', desc: 'info@proptradecapital.com' },
                    { icon: Calendar, title: 'Office Hours', desc: 'Mon-Fri: 9:00 AM - 6:00 PM EST' }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-3 hover-lift p-3 rounded-lg"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <item.icon className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{item.title}</p>
                        <p className="text-gray-600 dark:text-gray-300">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                  <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      <strong>Quick Response:</strong> Most inquiries are responded to within 2-4 hours during business hours.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Investor Subscription Section */}
      <section id="invest" className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Become an Investment Partner</h2>
            <p className="text-gray-600 dark:text-gray-300">Join our network of successful investors and traders</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="hover-lift">
              <CardHeader>
                <CardTitle>Investor Application</CardTitle>
                <CardDescription>
                  Complete the form below to be considered for our investment partnership program
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubscriptionSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="full-name">Full Name *</Label>
                      <Input
                        id="full-name"
                        value={subscriptionForm.fullName}
                        onChange={(e) => setSubscriptionForm({...subscriptionForm, fullName: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email-invest">Email *</Label>
                      <Input
                        id="email-invest"
                        type="email"
                        value={subscriptionForm.email}
                        onChange={(e) => setSubscriptionForm({...subscriptionForm, email: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone-invest">Phone *</Label>
                      <Input
                        id="phone-invest"
                        value={subscriptionForm.phone}
                        onChange={(e) => setSubscriptionForm({...subscriptionForm, phone: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="company-invest">Company</Label>
                      <Input
                        id="company-invest"
                        value={subscriptionForm.company}
                        onChange={(e) => setSubscriptionForm({...subscriptionForm, company: e.target.value})}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="investment-amount">Investment Amount *</Label>
                    <Select value={subscriptionForm.investmentAmount} onValueChange={(value) => setSubscriptionForm({...subscriptionForm, investmentAmount: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select investment range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10k-50k">$10,000 - $50,000</SelectItem>
                        <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                        <SelectItem value="100k-250k">$100,000 - $250,000</SelectItem>
                        <SelectItem value="250k-500k">$250,000 - $500,000</SelectItem>
                        <SelectItem value="500k+">$500,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="experience">Trading Experience *</Label>
                    <Select value={subscriptionForm.experience} onValueChange={(value) => setSubscriptionForm({...subscriptionForm, experience: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner (0-2 years)</SelectItem>
                        <SelectItem value="intermediate">Intermediate (2-5 years)</SelectItem>
                        <SelectItem value="experienced">Experienced (5-10 years)</SelectItem>
                        <SelectItem value="expert">Expert (10+ years)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="risk-tolerance">Risk Tolerance *</Label>
                    <Select value={subscriptionForm.riskTolerance} onValueChange={(value) => setSubscriptionForm({...subscriptionForm, riskTolerance: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select risk tolerance" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="conservative">Conservative</SelectItem>
                        <SelectItem value="moderate">Moderate</SelectItem>
                        <SelectItem value="aggressive">Aggressive</SelectItem>
                        <SelectItem value="very-aggressive">Very Aggressive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="investment-goals">Investment Goals *</Label>
                    <Textarea
                      id="investment-goals"
                      value={subscriptionForm.investmentGoals}
                      onChange={(e) => setSubscriptionForm({...subscriptionForm, investmentGoals: e.target.value})}
                      placeholder="Describe your investment objectives and what you hope to achieve..."
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="additional-info">Additional Information</Label>
                    <Textarea
                      id="additional-info"
                      value={subscriptionForm.additionalInfo}
                      onChange={(e) => setSubscriptionForm({...subscriptionForm, additionalInfo: e.target.value})}
                      placeholder="Any other relevant information you'd like to share..."
                    />
                  </div>
                  
                  <Button type="submit" disabled={isLoading} className="w-full hover-scale">
                    {isLoading ? 'Submitting...' : 'Submit Application'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="h-6 w-6" />
                <span className="text-lg font-bold">PropTrade Capital</span>
              </div>
              <p className="text-gray-400 text-sm">
                Empowering traders worldwide with cutting-edge technology and capital support.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#about" className="hover:text-white transition">About Us</a></li>
                <li><a href="#services" className="hover:text-white transition">Trading Programs</a></li>
                <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
                <li><a href="#invest" className="hover:text-white transition">Invest With Us</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Trading Academy</a></li>
                <li><a href="#" className="hover:text-white transition">Market Analysis</a></li>
                <li><a href="#" className="hover:text-white transition">Risk Management</a></li>
                <li><a href="#" className="hover:text-white transition">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Indian Markets</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="https://www.nseindia.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">NSE India</a></li>
                <li><a href="https://www.bseindia.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">BSE India</a></li>
                <li><a href="https://www.sebi.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">SEBI</a></li>
                <li><a href="https://www.rbi.org.in" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">RBI</a></li>
                <li><a href="https://www.mcxsx.in" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">MCX-SX</a></li>
                <li><a href="https://www.cdslindia.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">CDSL</a></li>
                <li><a href="https://www.nsdl.co.in" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">NSDL</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Risk Disclosure</a></li>
                <li><a href="#" className="hover:text-white transition">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 PropTrade Capital. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Cookie Consent */}
      <CookieConsent />
      
      {/* Admin Popup */}
      <AdminPopup />
    </div>
  )
}