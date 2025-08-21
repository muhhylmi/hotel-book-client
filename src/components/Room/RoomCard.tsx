import React, { useState } from 'react';
import { Users, Wifi, Car, Coffee, Star } from 'lucide-react';
import { BookingForm } from '../Booking/BookingForm';

interface Room {
  id: string;
  name: string;
  description: string;
  type: string;
  price: number;
  capacity: number;
  imageUrl?: string;
  amenities: string[];
}

interface RoomCardProps {
  room: Room;
  user: any;
}

const amenityIcons: { [key: string]: React.ReactNode } = {
  'wifi': <Wifi className="h-4 w-4" />,
  'parking': <Car className="h-4 w-4" />,
  'breakfast': <Coffee className="h-4 w-4" />,
  'minibar': <Coffee className="h-4 w-4" />
};

export function RoomCard({ room, user }: RoomCardProps) {
  const [showBookingForm, setShowBookingForm] = useState(false);

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <div className="relative">
          <img
            src={room.imageUrl || 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800'}
            alt={room.name}
            className="w-full h-64 object-cover"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-2">
            <span className="text-lg font-bold text-gray-800">IDR {room.price.toLocaleString()}</span>
            <span className="text-sm text-gray-600">/night</span>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{room.name}</h3>
              <p className="text-blue-600 font-medium capitalize">{room.type}</p>
            </div>
            <div className="flex items-center space-x-1 bg-gray-50 rounded-full px-3 py-1">
              <Users className="h-4 w-4 text-gray-600" />
              <span className="text-sm text-gray-600">{room.capacity} guests</span>
            </div>
          </div>
          
          <p className="text-gray-700 mb-4 line-clamp-2">{room.description}</p>
          
          {room.amenities && room.amenities.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Amenities</h4>
              <div className="flex flex-wrap gap-2">
                {room.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center space-x-1 bg-gray-50 rounded-full px-3 py-1">
                    {amenityIcons[amenity.toLowerCase()] || <Star className="h-4 w-4" />}
                    <span className="text-sm text-gray-700 capitalize">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <button
            onClick={() => user ? setShowBookingForm(true) : alert('Please login to book a room')}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all"
          >
            {user ? 'Book Now' : 'Login to Book'}
          </button>
        </div>
      </div>

      {showBookingForm && (
        <BookingForm
          room={room}
          onClose={() => setShowBookingForm(false)}
        />
      )}
    </>
  );
}