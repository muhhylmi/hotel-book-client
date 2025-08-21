import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, gql } from '@apollo/client';
import { RoomCard } from '../Room/RoomCard';
import { Star, MapPin, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const HOTEL_QUERY = gql`
  query Hotel($id: ID!) {
    hotel(id: $id) {
      id
      name
      description
      address
      city
      country
      imageUrl
      rating
      rooms {
        id
        name
        description
        type
        price
        capacity
        imageUrl
        amenities
      }
    }
  }
`;

export function HotelDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data, loading, error } = useQuery(HOTEL_QUERY, {
    variables: { id }
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading hotel details...</p>
        </div>
      </div>
    );
  }

  if (error || !data?.hotel) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Hotel not found</p>
          <button 
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Hotels
          </button>
        </div>
      </div>
    );
  }

  const hotel = data.hotel;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative">
        <img
          src={hotel.imageUrl || 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1600'}
          alt={hotel.name}
          className="w-full h-96 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        <button
          onClick={() => navigate('/')}
          className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm rounded-full p-3 hover:bg-white transition-all"
        >
          <ArrowLeft className="h-6 w-6 text-gray-800" />
        </button>
        
        <div className="absolute bottom-6 left-6 right-6 text-white">
          <div className="flex items-center space-x-2 mb-2">
            <Star className="h-6 w-6 text-yellow-400 fill-current" />
            <span className="text-xl font-semibold">{hotel.rating.toFixed(1)}</span>
          </div>
          <h1 className="text-4xl font-bold mb-2">{hotel.name}</h1>
          <div className="flex items-center space-x-2">
            <MapPin className="h-5 w-5" />
            <p className="text-lg">{hotel.address}, {hotel.city}, {hotel.country}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Hotel</h2>
          <p className="text-gray-700 text-lg leading-relaxed">{hotel.description}</p>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Available Rooms</h2>
          {hotel.rooms && hotel.rooms.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {hotel.rooms.map((room: any) => (
                <RoomCard key={room.id} room={room} user={user} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <p className="text-gray-600 text-lg">No rooms available at this hotel.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}