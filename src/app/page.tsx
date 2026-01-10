'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Menu,
  X,
  ShoppingBag,
  Star,
  Heart,
  Zap,
  Shield,
  Truck,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ChevronRight,
  Award,
  Users,
  TrendingUp
} from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    description: 'High-fidelity audio with active noise cancellation and 30-hour battery life.',
    price: '$299',
    category: 'Electronics',
    badge: 'Bestseller',
    rating: 4.9,
    reviews: 256,
    features: ['Active Noise Cancellation', '30h Battery', 'Premium Sound']
  },
  {
    id: 2,
    name: 'Smart Home Hub',
    description: 'Central control for all your smart devices with voice assistant integration.',
    price: '$149',
    category: 'Smart Home',
    badge: 'New',
    rating: 4.7,
    reviews: 189,
    features: ['Voice Control', 'Multi-device Support', 'Easy Setup']
  },
  {
    id: 3,
    name: 'Ergonomic Office Chair',
    description: 'Designed for comfort with lumbar support and adjustable height settings.',
    price: '$449',
    category: 'Furniture',
    badge: 'Premium',
    rating: 4.8,
    reviews: 312,
    features: ['Lumbar Support', 'Adjustable', 'Breathable Mesh']
  },
  {
    id: 4,
    name: 'Mechanical Keyboard',
    description: 'RGB backlit with tactile switches and programmable keys for enthusiasts.',
    price: '$129',
    category: 'Electronics',
    badge: 'Popular',
    rating: 4.6,
    reviews: 428,
    features: ['RGB Lighting', 'Hot-swappable', 'Programmable']
  },
  {
    id: 5,
    name: '4K Ultra HD Monitor',
    description: '27-inch display with HDR support and 144Hz refresh rate for smooth visuals.',
    price: '$399',
    category: 'Electronics',
    badge: 'Featured',
    rating: 4.8,
    reviews: 567,
    features: ['4K Resolution', '144Hz', 'HDR Support']
  },
  {
    id: 6,
    name: 'Portable Power Bank',
    description: '20000mAh capacity with fast charging for all your devices on the go.',
    price: '$59',
    category: 'Accessories',
    badge: 'Value',
    rating: 4.5,
    reviews: 789,
    features: ['20000mAh', 'Fast Charge', 'Compact Design']
  },
  {
    id: 7,
    name: 'Wireless Charging Pad',
    description: 'Fast wireless charging compatible with all Qi-enabled devices.',
    price: '$49',
    category: 'Accessories',
    badge: 'Eco',
    rating: 4.4,
    reviews: 345,
    features: ['Qi Compatible', 'Fast Charging', 'LED Indicator']
  },
  {
    id: 8,
    name: 'Smart Watch Pro',
    description: 'Fitness tracking, heart rate monitoring, and smart notifications on your wrist.',
    price: '$249',
    category: 'Wearables',
    badge: 'Trending',
    rating: 4.7,
    reviews: 623,
    features: ['Health Tracking', 'Waterproof', '7-day Battery']
  }
]

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Verified Buyer',
    content: 'The quality exceeded my expectations. The headphones deliver incredible sound quality and the noise cancellation is top-notch.',
    rating: 5
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Verified Buyer',
    content: 'Fast shipping and excellent customer service. The smart home hub has transformed my daily routine.',
    rating: 5
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Verified Buyer',
    content: 'Best online shopping experience I\'ve had. The product quality is outstanding and the prices are competitive.',
    rating: 5
  }
]

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Electronics', 'Smart Home', 'Furniture', 'Accessories', 'Wearables']

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-8 w-8 text-accent2" />
              <span className="text-2xl font-bold">LuxeStore</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection('home')}
                className="text-sm font-medium hover:text-accent2 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('features')}
                className="text-sm font-medium hover:text-accent2 transition-colors"
              >
                Why Us
              </button>
              <Button
                onClick={() => scrollToSection('products')}
                variant="ghost"
              >
                Products
              </Button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="text-sm font-medium hover:text-accent2 transition-colors"
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-sm font-medium hover:text-accent2 transition-colors"
              >
                Contact
              </button>
            </div>

            <Button className="hidden md:flex bg-accent2 hover:bg-accent2/90" onClick={() => scrollToSection('products')}>
              Shop Now
            </Button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t">
            <div className="container mx-auto px-4 py-4 space-y-3">
              <button
                onClick={() => {
                  scrollToSection('home')
                  setIsMobileMenuOpen(false)
                }}
                className="block w-full text-left py-2 text-sm font-medium hover:text-accent2 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => {
                  scrollToSection('features')
                  setIsMobileMenuOpen(false)
                }}
                className="block w-full text-left py-2 text-sm font-medium hover:text-accent2 transition-colors"
              >
                Why Us
              </button>
              <button
                onClick={() => {
                  scrollToSection('products')
                  setIsMobileMenuOpen(false)
                }}
                className="block w-full text-left py-2 text-sm font-medium hover:text-accent2 transition-colors"
              >
                Products
              </button>
              <button
                onClick={() => {
                  scrollToSection('testimonials')
                  setIsMobileMenuOpen(false)
                }}
                className="block w-full text-left py-2 text-sm font-medium hover:text-accent2 transition-colors"
              >
                Reviews
              </button>
              <button
                onClick={() => {
                  scrollToSection('contact')
                  setIsMobileMenuOpen(false)
                }}
                className="block w-full text-left py-2 text-sm font-medium hover:text-accent2 transition-colors"
              >
                Contact
              </button>
              <Button
                className="w-full mt-4 bg-accent2 hover:bg-accent2/90"
                onClick={() => {
                  scrollToSection('products')
                  setIsMobileMenuOpen(false)
                }}
              >
                Shop Now
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-accent2/5 via-background to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge className="px-4 py-2 text-sm font-medium bg-accent2 text-accent2-foreground hover:bg-accent2/90">
              ✨ Premium Quality Products
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Discover Premium Products for
              <span className="text-accent2"> Modern Living</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Curated collection of high-quality electronics, smart home devices, and lifestyle essentials designed to elevate your everyday experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button size="lg" className="text-base px-8 bg-accent2 hover:bg-accent2/90" onClick={() => scrollToSection('products')}>
                Browse Products
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 border-accent2 text-accent2 hover:bg-accent2/10" onClick={() => scrollToSection('features')}>
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-12 border-t mt-12">
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-accent2">50K+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-accent2">1000+</div>
                <div className="text-sm text-muted-foreground">Products</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-accent2">4.9★</div>
                <div className="text-sm text-muted-foreground">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <Badge className="px-4 py-2 bg-accent2/10 text-accent2">Why Choose Us</Badge>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Experience Excellence
            </h2>
            <p className="text-lg text-muted-foreground">
              We're committed to providing exceptional products and an outstanding shopping experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-2 hover:border-accent2 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent2/10 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-accent2" />
                </div>
                <CardTitle>Premium Quality</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Every product is carefully selected and tested to ensure the highest quality standards.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent2 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Fast Shipping</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Free and fast shipping on all orders. Get your products delivered to your doorstep quickly.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent2 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent2/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-accent2" />
                </div>
                <CardTitle>Secure Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Your transactions are protected with industry-leading security measures and encryption.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent2 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>24/7 Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Our dedicated support team is available round the clock to assist you with any queries.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <Badge className="px-4 py-2 bg-accent2/10 text-accent2">Our Collection</Badge>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Premium Products
            </h2>
            <p className="text-lg text-muted-foreground">
              Explore our curated collection of premium products designed for modern living.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? 'rounded-full bg-accent2 hover:bg-accent2/90' : 'rounded-full'}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-all overflow-hidden border-2 hover:border-accent2">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between mb-2">
                    <Badge className={
                      product.badge === 'Bestseller' || product.badge === 'Featured'
                        ? 'bg-accent2 text-accent2-foreground hover:bg-accent2/90'
                        : 'bg-primary/10 text-primary hover:bg-primary/20'
                    }>
                      {product.badge}
                    </Badge>
                    <Badge variant="secondary">{product.category}</Badge>
                  </div>
                  <CardTitle className="text-xl line-clamp-2 group-hover:text-accent2 transition-colors">
                    {product.name}
                  </CardTitle>
                  <CardDescription className="line-clamp-2 mt-2">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pb-4">
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'fill-accent2 text-accent2'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {product.rating} ({product.reviews} reviews)
                    </span>
                  </div>

                  {/* Features */}
                  <div className="space-y-2 mb-4">
                    {product.features.slice(0, 3).map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent2" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="text-3xl font-bold text-accent2 mb-4">
                    {product.price}
                  </div>
                </CardContent>
                <CardFooter className="pt-4 border-t">
                  <Button className="w-full bg-accent2 hover:bg-accent2/90">
                    View Details
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <Badge className="px-4 py-2 bg-accent2/10 text-accent2">Customer Reviews</Badge>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              What Our Customers Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Don't just take our word for it. Here's what our customers have to say about their experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-2 hover:border-accent2/50 transition-colors">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-accent2 text-accent2"
                      />
                    ))}
                  </div>
                  <CardDescription className="text-base leading-relaxed">
                    "{testimonial.content}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent2/10 flex items-center justify-center">
                      <UserAvatar name={testimonial.name} />
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-gradient-to-br from-accent2/5 via-background to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="px-4 py-2 bg-accent2 text-accent2-foreground hover:bg-accent2/90">Get in Touch</Badge>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                  We'd Love to Hear From You
                </h2>
                <p className="text-lg text-muted-foreground">
                  Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent2/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5 text-accent2" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <p className="text-muted-foreground">support@luxestore.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent2/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-accent2" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Address</h3>
                    <p className="text-muted-foreground">
                      123 Business Street<br />
                      San Francisco, CA 94102
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <Button variant="outline" size="icon" className="rounded-full border-accent2 text-accent2 hover:bg-accent2/10">
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full border-accent2 text-accent2 hover:bg-accent2/10">
                  <Twitter className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full border-accent2 text-accent2 hover:bg-accent2/10">
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full border-accent2 text-accent2 hover:bg-accent2/10">
                  <Linkedin className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <Card className="border-2">
              <CardHeader>
                <CardTitle>Send us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you shortly.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium">
                      First Name
                    </label>
                    <Input id="firstName" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium">
                      Last Name
                    </label>
                    <Input id="lastName" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input id="email" type="email" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">
                    Subject
                  </label>
                  <Input id="subject" placeholder="How can we help?" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell us more about your inquiry..."
                    rows={5}
                  />
                </div>
                <Button className="w-full bg-accent2 hover:bg-accent2/90" size="lg">
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/50 mt-auto">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-8 w-8 text-accent2" />
                <span className="text-2xl font-bold">LuxeStore</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Premium products for modern living. Quality, reliability, and customer satisfaction guaranteed.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button onClick={() => scrollToSection('home')} className="text-muted-foreground hover:text-accent2 transition-colors">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('features')} className="text-muted-foreground hover:text-accent2 transition-colors">
                    Why Us
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('products')} className="text-muted-foreground hover:text-accent2 transition-colors">
                    Products
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('contact')} className="text-muted-foreground hover:text-accent2 transition-colors">
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Categories</h3>
              <ul className="space-y-2 text-sm">
                {categories.filter(c => c !== 'All').map((category) => (
                  <li key={category}>
                    <button
                      onClick={() => {
                        setSelectedCategory(category)
                        scrollToSection('products')
                      }}
                      className="text-muted-foreground hover:text-accent2 transition-colors"
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button className="text-muted-foreground hover:text-accent2 transition-colors">
                    FAQ
                  </button>
                </li>
                <li>
                  <button className="text-muted-foreground hover:text-accent2 transition-colors">
                    Shipping Info
                  </button>
                </li>
                <li>
                  <button className="text-muted-foreground hover:text-accent2 transition-colors">
                    Returns
                  </button>
                </li>
                <li>
                  <button className="text-muted-foreground hover:text-accent2 transition-colors">
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <Separator className="my-8" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} LuxeStore. Developed by Artl Studio, LLC.
            </p>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent2">
                Terms of Service
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent2">
                Privacy Policy
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent2">
                Cookies
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function UserAvatar({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()

  return (
    <span className="text-sm font-semibold text-accent2">
      {initials}
    </span>
  )
}
