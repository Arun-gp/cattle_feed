import React from 'react';
import { Award, Users, Truck, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-green-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-6">About CattleFeed</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We've been dedicated to providing premium quality cattle feed for over a decade, 
              helping farmers across the region raise healthier and more productive livestock.
            </p>
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Founded in 2010 by a group of agricultural experts and farmers, CattleFeed was born 
                  from the simple belief that healthy livestock starts with quality nutrition.
                </p>
                <p>
                  What started as a small local feed mill has grown into a trusted partner for hundreds 
                  of dairy farmers, cattle ranchers, and poultry operators throughout the region.
                </p>
                <p>
                  Today, we continue to innovate and improve our products using the latest nutritional 
                  science while maintaining our commitment to quality, sustainability, and farmer success.
                </p>
              </div>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/162240/farm-cattle-landscape-nature-162240.jpeg"
                alt="Cattle grazing"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do, from product development to customer service.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Quality First</h3>
              <p className="text-gray-600">
                We never compromise on the quality of our ingredients or manufacturing processes.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Farmer Partnership</h3>
              <p className="text-gray-600">
                We work closely with farmers to understand their needs and challenges.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Reliable Service</h3>
              <p className="text-gray-600">
                Consistent delivery and responsive support when you need it most.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Animal Welfare</h3>
              <p className="text-gray-600">
                Committed to nutrition that promotes animal health and well-being.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our experienced team combines agricultural expertise with business acumen to serve you better.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <img
                src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg"
                alt="Team member"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="font-semibold text-xl mb-1">Dr. Rajesh Kumar</h3>
              <p className="text-green-600 mb-2">Animal Nutritionist</p>
              <p className="text-gray-600 text-sm">
                25+ years experience in livestock nutrition and feed formulation
              </p>
            </div>

            <div className="text-center">
              <img
                src="https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg"
                alt="Team member"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="font-semibold text-xl mb-1">Priya Sharma</h3>
              <p className="text-green-600 mb-2">Operations Manager</p>
              <p className="text-gray-600 text-sm">
                Expert in supply chain management and quality assurance
              </p>
            </div>

            <div className="text-center">
              <img
                src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg"
                alt="Team member"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="font-semibold text-xl mb-1">Arun Patel</h3>
              <p className="text-green-600 mb-2">Technical Advisor</p>
              <p className="text-gray-600 text-sm">
                Specializes in modern farming techniques and livestock management
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;